import { supabase } from "../lib/supabase";
import Input from "../components/Input";
import PickupTimeSelector from "../components/PickupTimeSelector";
import ReservationSummary from "../components/ReservationSummary";
import Button from "../components/Button";

import {
  Form,
  redirect,
  useActionData,
  useNavigation,
} from "react-router";

import { useEffect, useState } from "react";

import {
  validateField,
  validateReservation,
} from "../lib/reservationValidation";

// includes the selected product in the browser tab title
export function meta({ loaderData }) {
  const name = loaderData?.product?.name;

  return [
    {
      title: name
        ? `Reserve ${name} | Oddganic`
        : "Reservation | Oddganic",
    },
  ];
}

// fetches the selected product and its pickup information
export async function clientLoader({ params, request }) {
  const productId = params.productId;

  // get the quantity from the url
  const url = new URL(request.url);
  const quantity = Number(url.searchParams.get("quantity") || 1);

  const { data: product, error } = await supabase
    .from("product_listings")
    .select(
      "id, name, price, unit, available_quantity, image_url, thumbnail_url, pickup_location_id"
    )
    .eq("id", productId)
    .eq("status", "available")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  // check that the quantity is a whole number and within available stock
  if (
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > product.available_quantity
  ) {
    throw new Error("Invalid product quantity");
  }

  const { data: pickup, error: pickupError } = await supabase
    .from("pickup_locations")
    .select("name, address, postal_code, city")
    .eq("id", product.pickup_location_id)
    .single();

  if (pickupError) {
    throw new Error(pickupError.message);
  }

  return { product, pickup, quantity };
}

// clientAction handles the submitted form on the client
export async function clientAction({ request, params }) {
  // read the submitted values from the form
  const formData = await request.formData();

  const values = {
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    pickup_time: String(formData.get("pickup_time") || ""),
  };

  // validate all fields before creating a reservation
  const errors = validateReservation(values);

  // Object.keys() returns the names of the fields containing errors
  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  // get the requested quantity from the current reservation url
  const url = new URL(request.url);
  const quantity = Number(url.searchParams.get("quantity") || 1);

  if (!Number.isInteger(quantity) || quantity < 1) {
    return {
      formError: "The selected quantity is invalid.",
    };
  }

  // the database function checks stock and calculates the actual price
  const { data, error } = await supabase.rpc("create_reservation", {
    p_product_id: params.productId,
    p_quantity: quantity,
    p_name: values.name,
    p_email: values.email,
    p_phone: values.phone,
    p_pickup_time: values.pickup_time,
  });

  // display a readable message instead of exposing database error details
  if (error || !data) {
    return {
      formError:
        "We could not complete your reservation. Check product availability and try again.",
    };
  }

  // redirect only after the reservation has been created successfully
  return redirect(`/reservation/${data}`);
}

export default function Reservation({ loaderData }) {
  const { product, pickup, quantity } = loaderData;

  const totalPrice = product.price * quantity;

  // useActionData contains the validation results returned by clientAction
  const actionData = useActionData();

  // useNavigation tells us if a form submission or navigation is in progress
  const navigation = useNavigation();
  const isSubmitting = navigation.state !== "idle";

  // store the errors so we can update them while the user corrects fields
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (actionData) {
      // replace previous field errors with the latest validation results
      setErrors(actionData.errors || {});
    }
  }, [actionData]);

  useEffect(() => {
    if (!actionData) {
      return;
    }

    // find the first invalid field in the order of the form
    const fields = [
      "name",
      "email",
      "phone",
      "pickup_time",
    ];

    const firstError = fields.find(
      (field) => actionData.errors?.[field]
    );

    if (firstError) {
      // move focus after the error messages have been rendered
      const frame = requestAnimationFrame(() => {
        document.getElementById(firstError)?.focus();
      });

      return () => cancelAnimationFrame(frame);
    }

    // focus the general error message if the database request failed
    if (actionData.formError) {
      document.getElementById("reservation-error")?.focus();
    }
  }, [actionData]);

  function handleBlur(event) {
    const { name, value } = event.target;

    // validate the field when the user leaves it
    const error = validateField(name, value);

    // preserve the other field errors while updating this one
    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: error,
    }));
  }

  function handleChange(event) {
    const { name, value } = event.target;

    // only validate while typing if the field already has an error
    if (errors[name]) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        [name]: validateField(name, value),
      }));
    }
  }

  function handlePickupChange(event) {
    // remove the pickup time error once a valid option is selected
    setErrors((previousErrors) => ({
      ...previousErrors,
      pickup_time: validateField(
        "pickup_time",
        event.target.value
      ),
    }));
  }

  function handleFormKeyDown(event) {
    // prevent enter from submitting while interacting with input fields
    // enter and space still work on the confirmation button
    if (
      event.key === "Enter" &&
      event.target.tagName === "INPUT" &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
    }
  }

  function handleSubmit(event) {
    // prevent another submission while one is already in progress
    if (isSubmitting) {
      event.preventDefault();
    }
  }

  return (
    <main className="p-4 space-y-6">
      <h1
        tabIndex={-1}
        className="text-xl font-bold text-center"
      >
        Reservation
      </h1>

      {/* selected product */}
      <section className="flex gap-4 border-b border-border pb-4">
        <img
          src={product.thumbnail_url || product.image_url}
          srcSet={
            product.thumbnail_url
              ? `${product.thumbnail_url} 400w, ${product.image_url} 800w`
              : undefined
          }
          sizes="33vw"
          alt={product.name}
          width={400}
          height={400}
          className="w-1/3 aspect-square object-cover"
        />

        <div className="flex-1 space-y-2">
          <h2 className="font-bold">
            {product.name}
          </h2>

          <p className="text-sm">
            Quantity: {quantity} {product.unit}
          </p>

          <p className="text-xl font-bold text-right">
            {totalPrice.toFixed(2)} DKK
          </p>
        </div>
      </section>

      {/* collection address associated with the product */}
      <section className="space-y-2">
        <h2 className="text-lg font-bold">
          Pickup Details
        </h2>

        <p className="font-medium">
          {pickup.name}
        </p>

        <p>
          {pickup.address}, {pickup.postal_code} {pickup.city}
        </p>
      </section>

      {/* react router Form submits the values to clientAction */}
      {/* noValidate lets us display our own accessible validation messages */}
      <Form
        method="post"
        noValidate
        className="space-y-6"
        onKeyDown={handleFormKeyDown}
        onSubmit={handleSubmit}
      >
        <section className="space-y-3">
          <h2 className="text-lg font-bold">
            Contact details
          </h2>

          <p className="text-sm text-text-02">
            Enter your contact details for your reservation.
          </p>

          <Input
            label="Full name"
            name="name"
            placeholder="Enter your full name"
            autoComplete="name"
            required
            error={errors.name}
            onBlur={handleBlur}
            onChange={handleChange}
          />

          <Input
            label="Email address"
            name="email"
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            required
            error={errors.email}
            onBlur={handleBlur}
            onChange={handleChange}
          />

          <Input
            label="Phone number"
            name="phone"
            type="tel"
            placeholder="Enter your phone number"
            autoComplete="tel"
            required
            error={errors.phone}
            onBlur={handleBlur}
            onChange={handleChange}
          />
        </section>

        <PickupTimeSelector
          error={errors.pickup_time}
          onChange={handlePickupChange}
        />

        <ReservationSummary
          product={product}
          quantity={quantity}
        />

        {/* display a general error if the reservation could not be created */}
        {actionData?.formError && !isSubmitting && (
          <p
            id="reservation-error"
            tabIndex={-1}
            role="alert"
            className="border border-error rounded-md p-3 text-sm text-error"
          >
            Error: {actionData.formError}
          </p>
        )}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-text-inverse w-full"
        >
          {isSubmitting
            ? "Confirming..."
            : "Confirm Reservation"}
        </Button>

        {/* communicate the submission state without moving focus */}
        <p
          role="status"
          className="text-sm text-text-02"
        >
          {isSubmitting
            ? "Your reservation is being processed."
            : ""}
        </p>
      </Form>
    </main>
  );
}
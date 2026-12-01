import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Shipping & Returns in Europe",
  description: "Europe shipping, delivery, tracking, damaged items and returns at Harborline Cards. Europe shipping is €50 flat per order, delivery in about 3 days, import tax included.",
  alternates: { canonical: "/shipping-returns", languages: { en: "/shipping-returns", "x-default": "/shipping-returns" } },
};

export default function ShippingReturns() {
  return (
    <InfoPage title="Shipping & Returns">
      <h2>Order processing</h2>
      <p>Orders are processed after payment has been confirmed. Processing times may vary depending on product availability, order volume, and whether an item is a pre-order.</p>
      <h2>Europe shipping and delivery</h2>
      <p>Europe shipping: €50 flat per order, delivery in about 3 days, import tax included. Checkout is available for delivery to EU countries plus the United Kingdom, Switzerland and Norway.</p>
      <p>Prices are shown in EUR. The €50 Europe shipping charge is included in your checkout total before you submit your order request.</p>
      <h2>Order tracking</h2>
      <p>When tracking is available, tracking details will be provided after your order has been dispatched. See <Link className="text-harbor underline" href="/track-order">track your order</Link>.</p>
      <h2>Damaged, missing, or incorrect items</h2>
      <p>If your order arrives damaged, contains an incorrect item, or appears to be missing a product, please contact customer support with your order number and clear photographs where applicable.</p>
      <h2>Returns and refunds</h2>
      <p>Please contact us before returning a product so we can provide the correct return instructions for your order. Return eligibility, refund conditions, and any applicable deadlines are explained in our <Link className="text-harbor underline" href="/refund-policy">refund policy</Link>. Nothing on this page removes consumer rights that apply to your purchase.</p>
      <h2>Pre-orders</h2>
      <p>Pre-order items are expected to ship according to their announced release dates and supplier availability. Release dates may change, and estimated dates are not guaranteed unless expressly stated.</p>
      <h2>Contact us</h2>
      <p>For shipping or return inquiries, <Link className="text-harbor underline" href="/contact">contact our customer support team</Link> and include your order number where applicable.</p>
    </InfoPage>
  );
}

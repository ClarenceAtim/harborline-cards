import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { enabledPaymentMethods } from "@/lib/config";

export const metadata: Metadata = {
  title: "Payment Methods in Europe",
  description: "EUR payment methods at Harborline Cards, led by SEPA bank transfer, and how payment works after you place an order request.",
  alternates: { canonical: "/payment-methods", languages: { en: "/payment-methods", "x-default": "/payment-methods" } },
};

export default function Payments() {
  return (
    <InfoPage title="Payment Methods">
      <p>Harborline Cards prices orders in EUR for customers in Europe. Available payment methods are displayed at checkout:</p>
      <ul>
        {enabledPaymentMethods().map((m) => <li key={m.id}><strong>{m.label}</strong>: {m.description}</li>)}
      </ul>
      <p>Checkout is an order request, not an instant card payment. After you submit your order, the seller reviews it and emails payment instructions. For SEPA bank transfer, those instructions include the IBAN and account name to use.</p>
      <p>Europe shipping is €50 flat per order and is included in the checkout total. Orders are processed after payment confirmation.</p>
      <p>If you experience a payment issue, please <Link className="text-harbor underline" href="/contact">contact us</Link> and include your order number if one has been generated.</p>
      <p>For your security, never send your full payment card number or security code by email or text.</p>
    </InfoPage>
  );
}

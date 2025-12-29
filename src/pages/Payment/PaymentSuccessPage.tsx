import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { paymentService } from "../../services/payment.service";

const PaymentSuccessPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );
  const [error, setError] = useState("");

  useEffect(() => {
    const confirmPayment = async () => {
      if (!sessionId) {
        setStatus("error");
        setError("Missing session ID");
        return;
      }

      try {
        await paymentService.confirmPayment(sessionId);
        setStatus("success");
      } catch (err: any) {
        console.error("Payment confirmation failed:", err);
        setStatus("error");
        setError(err.message || "Failed to confirm payment");
      }
    };

    confirmPayment();
  }, [sessionId]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      {status === "loading" && (
        <div className="space-y-6">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto"></div>
          <h2 className="text-2xl font-bold text-gray-900">
            Confirming your payment...
          </h2>
          <p className="text-gray-500">
            Please wait while we verify your transaction.
          </p>
        </div>
      )}

      {status === "success" && (
        <div className="space-y-8 animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <svg
              className="w-12 h-12 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <div className="space-y-3">
            <h2 className="text-4xl font-extrabold text-gray-900">
              Payment Successful!
            </h2>
            <p className="text-xl text-gray-500 max-w-md mx-auto">
              Your reservation has been confirmed. We've sent a confirmation
              email to your inbox.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link
              to="/my-reservations"
              className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
            >
              View My Reservations
            </Link>
            <Link
              to="/"
              className="px-8 py-3 bg-gray-50 text-gray-700 rounded-xl font-bold hover:bg-gray-100 transition-all border border-gray-200"
            >
              Back to Home
            </Link>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="space-y-8 animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto">
            <svg
              className="w-12 h-12 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <div className="space-y-3">
            <h2 className="text-3xl font-bold text-gray-900">
              Payment Confirmation Error
            </h2>
            <p className="text-red-500 font-medium">{error}</p>
            <p className="text-gray-500 max-w-md mx-auto">
              Don't worry, your payment might have been processed. Please check
              your reservations or contact support if you have issues.
            </p>
          </div>
          <div className="pt-6">
            <Link
              to="/my-reservations"
              className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg"
            >
              Check My Reservations
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentSuccessPage;

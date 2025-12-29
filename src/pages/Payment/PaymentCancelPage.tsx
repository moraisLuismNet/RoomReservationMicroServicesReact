import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { reservationService } from "@/services/reservation.service";

const PaymentCancelPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const reservationId = searchParams.get("reservation_id");
  const [isProcessing, setIsProcessing] = useState(true);

  useEffect(() => {
    const cancelPendingReservation = async () => {
      if (reservationId) {
        try {
          await reservationService.cancelReservation(parseInt(reservationId));
        } catch (error) {
          console.error("Failed to cancel pending reservation:", error);
        }
      }
      setIsProcessing(false);
    };

    cancelPendingReservation();
  }, [reservationId]);

  if (isProcessing) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <div className="space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
          <svg
            className="w-12 h-12 text-yellow-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <div className="space-y-3">
          <h2 className="text-4xl font-extrabold text-gray-900">
            Payment Cancelled
          </h2>
          <p className="text-xl text-gray-500 max-w-md mx-auto">
            Process was interrupted and no charge was made. The pending
            reservation has been cancelled.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
          <Link
            to="/"
            className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
          >
            Find a Room
          </Link>
          <Link
            to="/my-reservations"
            className="px-8 py-3 bg-gray-50 text-gray-700 rounded-xl font-bold hover:bg-gray-100 transition-all border border-gray-200"
          >
            My Reservations
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentCancelPage;

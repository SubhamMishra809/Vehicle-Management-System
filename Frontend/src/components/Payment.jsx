import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import API from "../axios";

const Payment = () => {

  const { bookingId } = useParams();

  const [booking, setBooking] =
    useState(null);

  useEffect(() => {

    API.get("/booking/my-book")
      .then((res) => {

        const found =
          res.data.find(
            (b) =>
              b.bookingId ===
              Number(bookingId)
          );

        setBooking(found);
      })
      .catch(console.error);

  }, [bookingId]);

  const verifyPayment =
    async () => {

      try {

        await API.post(
          `/payment/pay/${bookingId}`
        );

        alert(
          "Payment Successful"
        );

        window.location.reload();

      } catch (err) {

        alert(
          err.response?.data ||
          "Payment Failed"
        );
      }
    };

  if (!booking)
    return <h2>Loading...</h2>;

  const upiLink =
    `upi://pay?pa=7855051688@ybl` +
    `&pn=Vehicle Rental` +
    `&am=${booking.totalAmount}` +
    `&cu=INR` +
    `&tn=${booking.bookingNumber}`;

  return (
    <div
      style={{
        textAlign: "center",
        padding: "30px",
      }}
    >
      <h1>Payment</h1>

      <h3>
        Booking :
        {booking.bookingNumber}
      </h3>

      <h3>
        Amount :
        ₹{booking.totalAmount}
      </h3>

      <QRCodeCanvas
        value={upiLink}
        size={250}
      />

      <p>
        Scan using
        PhonePe / GPay / Paytm
      </p>

      {booking.paymentStatus ===
        "PENDING" && (
        <button
          onClick={verifyPayment}
          className="btn-primary"
        >
          Verify Payment
        </button>
      )}

      {booking.paymentStatus ===
        "PAID" && (
        <h2
          style={{
            color: "green",
          }}
        >
          Payment Completed
        </h2>
      )}
    </div>
  );
};

export default Payment;
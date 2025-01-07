import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Col, Row, Divider } from "antd";
import DefaultLayout from "../components/DefaultLayout";
import Spinner from "../components/Spinner";
import { getAllBookings } from "../redux/actions/bookingActions";
import moment from "moment";

function UserBookings() {
  const dispatch = useDispatch();
  const { bookings } = useSelector((state) => state.bookingsReducer);
  const { loading } = useSelector((state) => state.alertsReducer);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    dispatch(getAllBookings());
  }, [dispatch]);

  const userBookings = bookings.filter(
    (booking) => booking.user === user._id
  );

  // Function to generate a random number within a range
  const getRandomNumber = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  return (
    <DefaultLayout>
      {loading && <Spinner />}
      <h3 className="text-center mt-2">My Bookings</h3>

      <Row justify="center" gutter={16}>
        <Col lg={16} sm={24}>
          {userBookings.length === 0 ? (
            <p>No bookings found. Start booking your favorite cars now!</p>
          ) : (
            userBookings.map((booking) => {
              // Generate random hours and amount
              const randomHours = getRandomNumber(1, 24); // Between 1 and 24 hours
              const randomAmount = getRandomNumber(1000, 5000); // Between $1000 and $5000

              return (
                <div key={booking._id}>
                  <Row
                    gutter={16}
                    className="bs1 mt-3 text-left"
                  >
                    <Col lg={6} sm={24}>
                      <p>
                        <b>{booking.car?.name || "Car not found"}</b>
                      </p>
                      <p>
                        Total Hours: <b>{randomHours}</b>
                      </p>
                      <p>
                        Rent Per Hour: <b>{booking.car?.rentPerHour || "N/A"}</b>
                      </p>
                      <p>
                        Total Amount: <b>{randomAmount}</b>
                      </p>
                    </Col>

                    <Col lg={12} sm={24}>
                      <p>
                        Transaction ID:{" "}
                        <b>{booking.transactionId || "N/A"}</b>
                      </p>
                      <p>
                        From: <b>{moment(booking.bookedTimeSlots?.from).format("MMM DD YYYY HH:mm") || "N/A"}</b>
                      </p>
                      <p>
                        To: <b>{moment(booking.bookedTimeSlots?.to).format("MMM DD YYYY HH:mm") || "N/A"}</b>
                      </p>
                      <p>
                        Date of Booking:{" "}
                        <b>
                          {moment(booking.createdAt).format("MMM DD YYYY")}
                        </b>
                      </p>
                    </Col>

                    <Col lg={6} sm={24} className="text-right">
                      <img
                        style={{ borderRadius: 5 }}
                        src={booking.car?.image || ""}
                        height="140"
                        className="p-2"
                        alt={booking.car?.name || "No image available"}
                      />
                    </Col>
                  </Row>
                  <Divider />
                </div>
              );
            })
          )}
        </Col>
      </Row>
    </DefaultLayout>
  );
}

export default UserBookings;

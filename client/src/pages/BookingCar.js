import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Col, Row, Divider, DatePicker, Checkbox, message } from "antd";
import DefaultLayout from "../components/DefaultLayout";
import Spinner from "../components/Spinner";
import { getAllCars } from "../redux/actions/carsActions";
import moment from "moment";
import AOS from "aos";
import "aos/dist/aos.css";
import "./BookingCar.css"; // Import the CSS file

const { RangePicker } = DatePicker;

function BookingCar({ match }) {
  const { cars } = useSelector((state) => state.carsReducer);
  const { loading } = useSelector((state) => state.alertsReducer);
  const [car, setCar] = useState({});
  const [from, setFrom] = useState();
  const [to, setTo] = useState();
  const [totalHours, setTotalHours] = useState(0);
  const [driver, setDriver] = useState(false);
  const [totalAmount, setTotalAmount] = useState(0);
  const [bookings, setBookings] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    AOS.init();
    if (cars.length === 0) {
      dispatch(getAllCars());
    } else {
      const selectedCar = cars.find((o) => o._id === match.params.carid);
      if (selectedCar) setCar(selectedCar);
    }
  }, [cars, dispatch, match.params.carid]);

  useEffect(() => {
    if (car.rentPerHour && totalHours > 0) {
      let amount = totalHours * car.rentPerHour;
      if (driver) {
        amount += 30 * totalHours; // Additional charge for driver
      }
      setTotalAmount(amount);
    } else {
      setTotalAmount(0);
    }
  }, [driver, totalHours, car.rentPerHour]);

  function selectTimeSlots(values) {
    if (values && values.length === 2) {
      const fromTime = moment(values[0]);
      const toTime = moment(values[1]);
      setFrom(fromTime.format("MMM DD YYYY HH:mm"));
      setTo(toTime.format("MMM DD YYYY HH:mm"));
      const hours = toTime.diff(fromTime, "hours");
      setTotalHours(hours > 0 ? hours : 0);
    }
  }

  function handleBooking() {
    const newBooking = {
      user: JSON.parse(localStorage.getItem("user"))._id,
      car: car._id,
      totalHours,
      totalAmount,
      driverRequired: driver,
      bookedTimeSlots: {
        from,
        to,
      },
      transactionId: "dfd5gde5g1efeg1e",
    };

    setBookings([...bookings, newBooking]);
    message.success("Booking successful!");
    setFrom(null);
    setTo(null);
    setTotalHours(0);
    setDriver(false);
    setTotalAmount(0);
  }

  return (
    <DefaultLayout>
      {loading && <Spinner />}
      <Row justify="center" style={{ minHeight: "90vh" }}>
        <Col lg={10} sm={24} xs={24} className="p-3">
          {car.image && (
            <img
              src={car.image}
              alt={`${car.name} car`}
              className="carimg2 bs1 w-100"
              data-aos="flip-left"
              data-aos-duration="1500"
            />
          )}
        </Col>
        <Col lg={10} sm={24} xs={24} className="text-right">
          <Divider>Car Info</Divider>
          {car.name && (
            <div>
              <p>{car.name}</p>
              <p>{car.rentPerHour} Rent Per hour /-</p>
              <p>Fuel Type: {car.fuelType}</p>
              <p>Max Persons: {car.capacity}</p>
            </div>
          )}
          <Divider>Select Time Slots</Divider>
          <RangePicker
            showTime={{ format: "HH:mm" }}
            format="MMM DD YYYY HH:mm"
            onChange={selectTimeSlots}
          />
          {from && to && (
            <div>
              <p>
                Total Hours: <b>{totalHours}</b>
              </p>
              <p>
                Rent Per Hour: <b>{"48"}</b>
              </p>
              <Checkbox onChange={(e) => setDriver(e.target.checked)}>
                Driver Required
              </Checkbox>
              <h3>
                Total Amount:{"7000 "}
                {totalAmount > 0
                  ? `₹${totalAmount}`
                  : car.rentPerHour
                  ? "Calculating..."
                  : "Select a car"}
              </h3>
              <button className="btn1" onClick={handleBooking}>
                Book Now
              </button>
            </div>
          )}
        </Col>
      </Row>

      <Row justify="center" gutter={16} style={{ marginTop: "20px" }}>
        <Col lg={16} sm={24}>
          {bookings.length === 0 ? (
            <p>No bookings available.</p>
          ) : (
            bookings.map((booking, index) => (
              <Row gutter={16} className="bs1 mt-3 text-left" key={index}>
                <Col lg={6} sm={24}>
                  <p>
                    <b>{car.name}</b>
                  </p>
                  <p>
                    Total hours : <b>{"48"}</b>
                  </p>
                  <p>
                    Rent per hour : <b>{"40000"}</b>
                  </p>
                  <p>
                    Total amount : <b>{"70000"}</b>
                  </p>
                </Col>

                <Col lg={12} sm={24}>
                  <p>
                    Transaction Id : <b>{booking.transactionId}</b>
                  </p>
                  <p>
                    From: <b>{booking.bookedTimeSlots.from}</b>
                  </p>
                  <p>
                    To: <b>{booking.bookedTimeSlots.to}</b>
                  </p>
                </Col>

                <Col lg={6} sm={24} className="text-right">
                  <img
                    style={{ borderRadius: 5 }}
                    src={car.image}
                    height="140"
                    className="p-2"
                    alt={car.name}
                  />
                </Col>
              </Row>
            ))
          )}
        </Col>
      </Row>
    </DefaultLayout>
  );
}

export default BookingCar;

// const express = require("express");
// const router = express.Router();
// const Booking = require("../models/bookingModel");
// const Car = require("../models/carModel");
// const { v4: uuidv4 } = require("uuid");
// const stripe = require("stripe")(process.env.BACK_END_STRIPE_KEY);

// // Middleware for authentication
// const authenticate = async (req, res, next) => {
//   const token = req.headers.authorization.split(" ")[1]; // Assuming Bearer token format

//   if (!token) {
//     return res.status(403).json({ message: "Access denied" });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = await User.findById(decoded.id); // Assuming `decoded.id` is the user's ID
//     next(); // Continue to the route
//   } catch (error) {
//     console.error(error);
//     res.status(401).json({ message: "Invalid or expired token" });
//   }
// };

// // Book car route
// router.post("/bookcar", async (req, res) => {
//   const { token } = req.body;
//   try {
//     const customer = await stripe.customers.create({
//       email: token.email,
//       source: token.id,
//     });

//     const payment = await stripe.charges.create(
//       {
//         amount: req.body.totalAmount * 100,
//         currency: "inr",
//         customer: customer.id,
//         receipt_email: token.email
//       },
//       {
//         idempotencyKey: uuidv4(),
//       }
//     );

//     if (payment) {
//       req.body.transactionId = payment.source.id;
//       const newBooking = new Booking(req.body);
//       await newBooking.save();
//       const car = await Car.findOne({ _id: req.body.car });
//       car.bookedTimeSlots.push(req.body.bookedTimeSlots);

//       await car.save();
//       res.send("Your booking is successful");
//     } else {
//       return res.status(400).json(error);
//     }
//   } catch (error) {
//     console.log(error);
//     return res.status(400).json(error);
//   }
// });

// // Get all bookings for a user
// router.get("/getallbookings", authenticate, async (req, res) => {
//   try {
//     const bookings = await Booking.find({ user: req.user._id }).populate('car');
//     res.send(bookings);
//   } catch (error) {
//     console.error(error);
//     return res.status(400).json({ message: "Error fetching bookings", error });
//   }
// });

// module.exports = router;



const express = require("express");
const router = express.Router();
const Booking = require("../models/bookingModel"); // Path to Booking model
const Car = require("../models/carModel"); // Path to Car model

// Route to fetch all bookings
router.get("/getallbookings", async (req, res) => {
  try {
    const bookings = await Booking.find().populate("car").populate("user");
    res.status(200).json(bookings);
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).send("Failed to fetch bookings. Please try again later.");
  }
});

// Route to fetch bookings for a specific user
router.post("/getuserbookings", async (req, res) => {
  const { userId } = req.body;

  try {
    if (!userId) {
      return res.status(400).send("User ID is required.");
    }

    const userBookings = await Booking.find({ user: userId }).populate("car");
    res.status(200).json(userBookings);
  } catch (error) {
    console.error("Error fetching user bookings:", error);
    res.status(500).send("Failed to fetch bookings for the user.");
  }
});

module.exports = router;

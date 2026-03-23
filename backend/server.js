import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import { createAdmin } from "./src/config/seedAdmin.js";
connectDB();
createAdmin();
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

import { Inngest } from "inngest";
import User from "../modals/User.js";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "my-app" });

// 1. Inngest function to save user data
const syncUserCreation = inngest.createFunction(
  { id: "sync-user-from-clerk" },
  { event: "clerk/user.created" },
  async ({ event }) => {
    const { id, first_name, last_name, email_addresses, image_url } =
      event.data;
    let username = email_addresses[0].email_address.split("@")[0];
    const user = await User.findOne({ username });
    if (user) {
      username = username + Math.floor(Math.random() * 10000);
    }
    const userData = {
      _id: id,
      email: email_addresses[0].email_address,
      full_name: `${first_name} ${last_name}`,
      username: username,
      profile_picture: image_url,
    };
    await User.create(userData);
  },
);

// 2. Inngest function to update user data
const syncUserUpdateion = inngest.createFunction(
  { id: "update-user-from-clerk" },
  { event: "clerk/user.updated" },
  async ({ event }) => {
    const { id, first_name, last_name, email_addresses, image_url } =
      event.data;

    // تصحيح: يجب استخراج الـ username أو تحديثه بشكل صحيح
    // هنا سنقوم بإنشائه من الإيميل كما في دالة الإنشاء، أو يمكنك تجاهل تحديث الـ username إذا كنت لا ترغب بتغييره
    let username = email_addresses[0].email_address.split("@")[0];

    const updatedUserData = {
      email: email_addresses[0].email_address,
      full_name: `${first_name} ${last_name}`,
      username: username,
      profile_picture: image_url,
    };
    await User.findByIdAndUpdate(id, updatedUserData);
  },
);

// 3. Inngest function to delete user data
const syncUserDeletion = inngest.createFunction(
  { id: "delete-user-from-clerk" },
  { event: "clerk/user.deleted" },
  async ({ event }) => {
    const { id } = event.data; // تصحيح: استخراج الـ id من الحدث
    await User.findByIdAndDelete(id);
  },
);

// 4. تصدير الوظائف لكي تعمل
export const functions = [
  syncUserCreation,
  syncUserUpdateion,
  syncUserDeletion,
];

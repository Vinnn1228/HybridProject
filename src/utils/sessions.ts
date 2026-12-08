import { auth, db } from "@/config/firebase";
import { signOut } from "firebase/auth";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

export const logSessionEvent = async (
  uid: string,
  email: string | null,
  action: "LOGIN" | "LOGOUT",
) => {
  try {
    await addDoc(collection(db, "session_logs"), {
      uid,
      email: email || "",
      action,
      timestamp: serverTimestamp(),
    });
  } catch {}
};

export const clearSession = async () => {
  const user = auth.currentUser;
  if (user) {
    await logSessionEvent(user.uid, user.email, "LOGOUT");
  }
  await signOut(auth);
};

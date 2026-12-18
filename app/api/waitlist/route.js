import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { validPlanChoice } from "../../pricing-plans";
import { platformNames } from "../../waitlist-platforms";

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ message: "Enter a valid email address." }, { status: 400 });
  }

  const email = typeof payload?.email === "string" ? payload.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ message: "Enter a valid email address." }, { status: 400 });
  }

  const platform = payload?.platform;
  if (platform !== undefined && (typeof platform !== "string" || !Object.hasOwn(platformNames, platform))) {
    return Response.json({ message: "Choose a supported store platform." }, { status: 400 });
  }

  const { plan, billingPeriod } = payload;
  if ((plan !== undefined || billingPeriod !== undefined) && !validPlanChoice(plan, billingPeriod)) {
    return Response.json({ message: "Choose a valid plan and billing period." }, { status: 400 });
  }

  const folder = join(process.cwd(), ".data", "waitlist");
  const key = createHash("sha256").update(email).digest("hex");
  try {
    await mkdir(folder, { recursive: true });
    await writeFile(join(folder, key + ".json"), JSON.stringify({ email, joinedAt: new Date().toISOString() }), { flag: "wx" });
  } catch (error) {
    if (error.code !== "EEXIST") {
      return Response.json({ message: "We couldn't save your email. Please try again." }, { status: 500 });
    }
  }

  if (plan) {
    // Keep preferences separate so returning signups can update them without changing joinedAt.
    const choices = join(process.cwd(), ".data", "waitlist-plans");
    try {
      await mkdir(choices, { recursive: true });
      await writeFile(join(choices, key + ".json"), JSON.stringify({ signupKey: key, plan, billingPeriod }));
    } catch {
      return Response.json({ message: "Your email is on the waitlist, but we couldn't save your plan preference. Please try again." }, { status: 500 });
    }
  }

  if (platform) {
    const interestFolder = join(process.cwd(), ".data", "waitlist-platforms");
    try {
      await mkdir(interestFolder, { recursive: true });
      await writeFile(join(interestFolder, key + "." + platform + ".json"), JSON.stringify({ signupKey: key, platform, registeredAt: new Date().toISOString() }), { flag: "wx" });
    } catch (error) {
      if (error.code !== "EEXIST") {
        return Response.json({ message: "Your email is on the waitlist, but we couldn't save your platform choice. Please try again." }, { status: 500 });
      }
    }
  }

  return Response.json({ message: platform ? "You're on the waitlist. Your interest in " + platformNames[platform] + " was recorded." : "You're on the waitlist." });
}
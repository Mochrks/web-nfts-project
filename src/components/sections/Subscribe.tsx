import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { showToast, subscribeNewsletter } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { textVariant, viewportConfig } from "../../utils/motion";
import Button from "../ui/Button";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Subscribe = () => {
  const dispatch = useAppDispatch();
  const newsletter = useAppSelector((state) => state.ui.newsletter);
  const [emailInput, setEmailInput] = useState("");
  const [error, setError] = useState("");

  const formattedSubscribers =
    newsletter.subscriberCount > 323000
      ? `${newsletter.subscriberCount.toLocaleString()}`
      : "323k+";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = emailInput.trim();

    if (!EMAIL_REGEX.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    dispatch(subscribeNewsletter(trimmed));
    dispatch(
      showToast({
        message: "Subscribed! You'll get early access to upcoming NFT drops.",
        variant: "success",
      })
    );
    setEmailInput("");
  };

  return (
    <motion.section
      id="subscribe"
      variants={textVariant(0.15)}
      initial="hidden"
      whileInView="show"
      viewport={viewportConfig}
      className={`${styles.flexCenter} ${styles.marginY} ${styles.padding} flex-col bg-discount-gradient rounded-[20px] box-shadow scroll-mt-24`}
    >
      <div className="w-full max-w-[760px] flex flex-col items-center text-center">
        <h2 className={styles.heading2}>Never miss a drop</h2>
        <p className={`${styles.paragraph} mt-4 text-center`}>
          Join our community of{" "}
          <span className="text-white font-semibold">{formattedSubscribers}</span> subscribers and
          never miss an update. Subscribe now to be the first to know about exclusive drops,
          featured artists, and limited offers.
        </p>

        {newsletter.subscribed ? (
          <div className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 px-5 py-3.5 text-sm sm:text-base text-emerald-200">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>
              You&apos;re subscribed with <strong className="text-white">{newsletter.email}</strong>
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full max-w-[540px] mt-8 flex flex-col sm:flex-row gap-3"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={emailInput}
              onChange={(e) => {
                setEmailInput(e.target.value);
                if (error) setError("");
              }}
              placeholder="Enter your email address"
              className="flex-1 rounded-[10px] bg-[#08030A]/80 border border-white/15 px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-white/40 focus:outline-none focus:border-[#C620A6]"
              required
            />
            <Button type="submit" variant="gradient" className="shrink-0">
              Subscribe
            </Button>
          </form>
        )}

        {error && <p className="mt-2.5 text-xs sm:text-sm text-rose-400">{error}</p>}
      </div>
    </motion.section>
  );
};

export default Subscribe;

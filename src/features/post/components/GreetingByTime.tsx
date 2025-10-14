import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import GreetingText from "./GreetingText";

export default function GreetingByTime() {
  const t = useTranslations("HomePage");
  const now = new Date();
  const hourVN = (now.getUTCHours() + 7) % 24;

  let greeting = t("greeting_morning");
  let iconSrc = "/icons/morningIcon.png";

  if (hourVN >= 12 && hourVN < 18) {
    greeting = t("greeting_afternoon");
    iconSrc = "/icons/afternoonIcon.png";
  } else if (hourVN >= 18 || hourVN < 5) {
    greeting = t("greeting_evening");
    iconSrc = "/icons/eveningIcon.png";
  }

  const icon = (
    <motion.img
      src={iconSrc}
      alt="greeting-icon"
      style={{
        height: "36px",
        width: "36px",
        marginBottom: "5px",
      }}
      animate={{
        rotate: [0, 25, -15, 25, -10, 15, 0],
      }}
      transition={{
        duration: 1,
        repeat: Infinity,
        repeatDelay: 0.5,
      }}
    />
  );

  return (
    <GreetingText
      icon={
        <img
          src={iconSrc}
          style={{
            height: "36px",
            width: "36px",
            marginBottom: "5px",
          }}
        ></img>
      }
    >
      {greeting}
    </GreetingText>
  );
}

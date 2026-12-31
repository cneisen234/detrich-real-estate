import { business } from "@/lib/detrich-real-estate";

const REACH = `Please try again, or call ${business.phone}.`;

/** Said in more than one place, so written once. */
export const WORDS = {
  offline: "You're offline. What you typed is still here, so try again once you're back online.",
  noAnswer: `We didn't get an answer, so we can't tell if it went through. ${REACH}`,
  trouble: `Something went wrong on our side. ${REACH}`,
  robot: `We couldn't check that you're a person. ${REACH}`,
  outOfDate: "This page is out of date. Please open it again.",
  tooLong: "That's too long to send. Please shorten it.",
  someWrong: "Please fix the boxes marked above.",
};

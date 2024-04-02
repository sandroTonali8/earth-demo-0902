import { AutoReport } from "dde-log-reporter";
import { useAtom } from "jotai";
import { useEffect } from "react";

import { reporterAtom } from "@/globals/reporter";
import { userAtom } from "@/globals/user";

const Reporter = () => {
  const [reporter, setReporter] = useAtom(reporterAtom);
  const [currentUser, setCurrentUser] = useAtom(userAtom);

  useEffect(() => {
    // earthexplorer2.0(test)
    const autoReport = new AutoReport(
      import.meta.env.VITE_CHANNEL,
      import.meta.env.VITE_TARGET_URL,
      import.meta.env.VITE_AUTH_URL,
      currentUser.id ? "" + currentUser.id : "guest",
    );
    autoReport.init(() => {
      const preUrl = document.referrer ? document.referrer : "直接访问";
      autoReport.sendPageOpenEvent(preUrl);
    });
    setReporter(autoReport);
  }, []);

  useEffect(() => {
    if (reporter) {
      reporter.updateUser(currentUser.id ? "" + currentUser.id : "guest");
    }
  }, [currentUser]);

  return <></>;
};

export default Reporter;

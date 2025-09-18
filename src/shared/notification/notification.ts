import OneSignalService from "./onesignal";

const notificationService = OneSignalService(process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID || "");

notificationService.init();

export default notificationService;

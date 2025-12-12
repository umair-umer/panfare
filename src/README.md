<!-- //for apple Local notification

RNFBMessaging+UNUserNotificationCenter.m

change notification method line -----

- (void)userNotificationCenter:(UNUserNotificationCenter _)center
  willPresentNotification:(UNNotification _)notification
  withCompletionHandler:
  (void (^)(UNNotificationPresentationOptions options))completionHandler

replace this line ------- completionHandler(UNNotificationPresentationOptionNone);

    if (@available(iOS 14.0, *)) {
        completionHandler(UNNotificationPresentationOptionSound | UNNotificationPresentationOptionBadge |UNNotificationPresentationOptionBanner);
      } else {
        completionHandler(UNNotificationPresentationOptionAlert | UNNotificationPresentationOptionSound | UNNotificationPresentationOptionBadge);
        // Fallback on earlier versions
      } -->

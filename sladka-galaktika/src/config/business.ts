type BusinessContactConfig = {
  phoneDisplay: string | null;
  phoneE164: string | null;
  viberChatUrl: string | null;
};

export const businessContact: BusinessContactConfig = {
  phoneDisplay: null,
  phoneE164: null,
  viberChatUrl: null,
};

export const hasBusinessContact = Boolean(
  businessContact.phoneDisplay && businessContact.phoneE164,
) || Boolean(businessContact.viberChatUrl);

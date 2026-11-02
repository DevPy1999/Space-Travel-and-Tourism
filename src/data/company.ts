// Flyer: IATA code, mobile and sales contact. Official group page: office details
// and company history. The user selected the official address over the flyer.
export const company = {
  name: 'Space Travel and Tourism',
  groupName: 'Aswad Group',
  affiliation: 'Part of Aswad Group',
  founded: 1978,
  groupLogo: '/assets/logo/aswad-group.svg',
  groupLogoHero: '/assets/logo/aswad-group-hero.svg',
  groupWebsite: 'https://www.aswadgroup.com/',
  groupUrl: 'https://www.aswadgroup.com/info/space-travel',
  iataCode: '71 20027 5',
  mobile: '+966 54 947 1668',
  mobileDigits: '966549471668',
  officePhone: '+966 13 864 9122',
  officePhoneDigits: '966138649122',
  fax: '+966 13 895 4065',
  email: 'info@spacetravel.sa.com',
  representativeEmail: 'afzal.m@spacetravel.sa.com',
  alternateEmail: 'afzalm27@hotmail.com',
  representative: 'Muhammad Afzal',
  representativeRole: 'Sales Representative',
  address: 'Al-Mosa Center, Prince Faisal Bin Fahad Street, near Silver Tower, P.O. Box 1945, Al Khobar, Kingdom of Saudi Arabia',
  mapAddress: 'Al-Mosa Center, Prince Faisal Bin Fahad Street, near Silver Tower, Al Khobar, Saudi Arabia',
  additionalPhones: [
    {label: '+966 13 889 5541', digits: '966138895541'},
    {label: '+966 13 894 6780', digits: '966138946780'},
  ],
} as const;

export const whatsappNumber = company.mobileDigits;
export const officeAddress = company.address;

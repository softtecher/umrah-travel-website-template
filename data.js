/* Edit this file to make the website yours. Everything below is sample content. */
window.SITE = {
  name: 'Your Travel Agency',
  phone: '+1 555 0100',
  whatsapp: '15550100',            // country code and number, digits only
  email: 'hello@example.com',
  address: '12 Example Street, Your City',
  hours: 'Saturday to Thursday, 10:00 to 19:00',
  currency: 'USD',
  locale: 'en-US',
};

/* type: umrah | hajj | tour.   seats: places left (0 shows "Full").   date: year-month-day. */
window.PACKAGES = [
  { id: 'umrah-10', type: 'umrah', title: 'Umrah, 10 nights', price: 1490, date: '2027-09-12', nights: 10, seats: 14,
    stay: '5 nights Makkah, 5 nights Madinah', scene: 'dawn',
    includes: ['Visa processing', 'Return flights', 'Hotel with breakfast', 'Airport transfers', 'Group guide'],
    days: [['Day 1', 'Arrive, transfer to Makkah'], ['Days 2 to 5', 'Umrah and time at the Haram'], ['Day 6', 'Travel to Madinah'], ['Days 7 to 10', 'Madinah and guided visits'], ['Day 11', 'Fly home']] },
  { id: 'umrah-family', type: 'umrah', title: 'Family Umrah, 14 nights', price: 1890, date: '2027-12-18', nights: 14, seats: 6,
    stay: '7 nights Makkah, 7 nights Madinah', scene: 'day',
    includes: ['Visa processing', 'Return flights', 'Family rooms', 'Breakfast and dinner', 'Private transfers'],
    days: [['Day 1', 'Arrive, transfer to Makkah'], ['Days 2 to 7', 'Umrah and rest days'], ['Day 8', 'Travel to Madinah'], ['Days 9 to 14', 'Madinah and family visits'], ['Day 15', 'Fly home']] },
  { id: 'hajj-2028', type: 'hajj', title: 'Hajj 2028: join the list', price: null, date: '2028-05-01', nights: null, seats: null,
    stay: 'Details follow the official announcement', scene: 'night',
    includes: ['Early notice of dates and prices', 'Document checklist', 'Free planning call'],
    days: [['Now', 'Join the list'], ['When announced', 'We send dates, price and terms'], ['After you confirm', 'Documents and preparation classes']] },
  { id: 'istanbul', type: 'tour', title: 'Istanbul in 5 days', price: 780, date: '2027-10-05', nights: 4, seats: 0,
    stay: '4 nights in the old city', scene: 'dusk',
    includes: ['Hotel with breakfast', 'Airport transfers', 'Two guided days', 'Bosphorus boat'],
    days: [['Day 1', 'Arrive, old town walk'], ['Day 2', 'Palace and Grand Bazaar'], ['Day 3', 'Boat on the Bosphorus'], ['Day 4', 'Free day'], ['Day 5', 'Fly home']] },
];

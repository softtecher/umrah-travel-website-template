# Umrah and travel agency website template

A fast, one-page website for travel, Hajj and Umrah agencies. Visitors see dates, prices, places left and a day-by-day plan, then send their question on WhatsApp or by email.

**[See the live demo](https://softtecher.github.io/umrah-travel-website-template/)**

![The template on a computer](preview.png)

- Change your packages, prices and contact details in one file, `data.js`
- Filter by Umrah, Hajj or tours
- A clear plan and "what is included" list for every trip
- "Places left" and "Full" labels that update from your data
- Contact form that opens WhatsApp or email with the message already written
- Works on phones, with a keyboard and with a screen reader
- No photos to license: the pictures are drawn in code
- No framework, no build step, no tracking

## Use it

1. Download this repository with **Code → Download ZIP**.
2. Open `data.js` and put in your own details.
3. Open `index.html` in your browser to check it.
4. Upload the files to any web host, or turn on GitHub Pages in your copy.

## Add a package

```js
{
  id: 'umrah-10', type: 'umrah', title: 'Umrah, 10 nights',
  price: 1490, date: '2027-09-12', nights: 10, seats: 14,
  stay: '5 nights Makkah, 5 nights Madinah', scene: 'dawn',
  includes: ['Visa processing', 'Return flights'],
  days: [['Day 1', 'Arrive, transfer to Makkah'], ['Days 2 to 5', 'Umrah and time at the Haram']]
}
```

- `type`: `umrah`, `hajj` or `tour`
- `price`: use `null` to show "To be announced"
- `seats`: `0` shows "Full" and changes the button to a waiting list
- `scene`: the picture, one of `dawn`, `day`, `dusk`, `night`

Colours are at the top of `style.css`.

## Before you go live

The packages, prices, dates and contact details are samples. Replace all of them. Check visa, health and Hajj registration rules with the official authority for your country, because they change.

## Want one built for your agency?

[SoftTecher](https://softtecher.com) builds travel websites with online booking, payments and WhatsApp automation. Write to info@softtecher.com.

## License

[MIT](LICENSE). Use it for your own agency or for a client.

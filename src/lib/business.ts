// Single source of truth for Gridcon's business details.
// The footer, the tel: link and the structured data all read from here.

const phone = '+61 433 335 444';

export const business = {
	name: 'Gridcon Concrete Structures',
	url: 'https://www.gridconvic.com.au',
	email: 'griffen@gridconvic.com.au',
	phone: {
		display: phone,
		href: `tel:${phone.replace(/\s/g, '')}`
	},
	address: {
		street: '49 Capella Crescent',
		suburb: 'Moorabbin',
		state: 'VIC',
		postcode: '3189',
		country: 'AU'
	},
	abn: '86 689 850 093',
	instagram: 'https://www.instagram.com/gridcon_vic/'
} as const;

export const addressLine = `${business.address.street}, ${business.address.suburb} ${business.address.state} ${business.address.postcode}`;

// schema.org GeneralContractor data for search engines
export const structuredData = {
	'@context': 'https://schema.org',
	'@type': 'GeneralContractor',
	name: business.name,
	url: business.url,
	email: business.email,
	telephone: business.phone.href.replace('tel:', ''),
	image: `${business.url}/og.jpg`,
	address: {
		'@type': 'PostalAddress',
		streetAddress: business.address.street,
		addressLocality: business.address.suburb,
		addressRegion: business.address.state,
		postalCode: business.address.postcode,
		addressCountry: business.address.country
	},
	areaServed: 'Melbourne, Victoria',
	sameAs: [business.instagram]
};

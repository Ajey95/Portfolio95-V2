export const storyPages = [
  { id: 'fantasy', label: 'Fantasy', title: 'ఊహలకు రెక్కలు', text: 'సాధ్యం కానిది కూడా సాధ్యమయ్యే ప్రపంచాలంటే నాకు ఇష్టం. మాయా కోటలు, కొత్త జీవులు, తెలియని దారులు… ఒక పుస్తకం తెరిస్తే ఊహలకు రెక్కలు వస్తాయి. కథ మొదలవగానే మరో ప్రపంచంలోకి అడుగు పెట్టినట్టుంటుంది.', english: 'I love worlds where the impossible feels possible. Magical castles, unfamiliar creatures and unknown paths give imagination room to wander.', caption: 'ప్రతి కథా ఒక కొత్త ప్రపంచానికి తలుపు.' },
  { id: 'thriller', label: 'Thriller', title: 'మరో పేజీ… మరో రహస్యం', text: 'తర్వాత ఏం జరుగుతుందో తెలుసుకోవాలనే ఆసక్తి నన్ను పేజీలు తిప్పేలా చేస్తుంది. చిన్న ఆధారం, ఊహించని మలుపు, చివరికి దొరికే సమాధానం… ఉత్కంఠభరితమైన కథల్లో నాకు నచ్చేది ఈ ప్రయాణమే.', english: 'A small clue, an unexpected turn, a question waiting for an answer. Suspense keeps me curious enough to turn another page.', caption: 'చిన్న ఆధారంలో పెద్ద కథ దాగుండొచ్చు.' },
  { id: 'adventure', label: 'Adventure', title: 'సాహసమే కథకు ఆరంభం', text: 'తెలియని చోటుకు ప్రయాణం, కొత్త స్నేహాలు, ఎదురయ్యే సవాళ్లు… సాహస కథలంటే నాకు ఇష్టం. గమ్యం ఎంత ముఖ్యమో, దారిలో నేర్చుకునే విషయాలు కూడా అంతే ముఖ్యం. ఆసక్తి ఉంటే ప్రతి మలుపూ ఒక ఆరంభమే.', english: 'Adventure means new places, unexpected friendships and challenges along the way. What we discover on the journey matters as much as where it ends.', caption: 'ఆసక్తి ఉంటే దారులెన్నో.' },
  { id: 'romance', label: 'Romance', title: 'చిన్న క్షణాల్లో అనుబంధం', text: 'పెద్ద మాటలకంటే చిన్న జాగ్రత్తల్లో కనిపించే ప్రేమ నాకు నచ్చుతుంది. ఒకరిని ఒకరు అర్థం చేసుకోవడం, తోడుగా ఉండడం, కలిసి ఎదగడం… మనుషుల మధ్య అనుబంధాన్ని చూపించే కథలు మనసుకు దగ్గరవుతాయి.', english: 'I enjoy stories about connection: the small acts of care, understanding and companionship that bring people closer.', caption: 'కొన్ని కథలు మనసులోనే నిలిచిపోతాయి.' },
  { id: 'old-books', label: 'Old books', title: 'పాత పుస్తకాల్లో కొత్త పరిచయం', text: 'పాత పుస్తకాలంటే ఒక ప్రత్యేకమైన ఇష్టం. అరిగిన అంచులు, మెత్తబడిన పేజీలు, పాతకాలపు బొమ్మలు… వాటిని తెరిచినప్పుడు కాలంతో కలిసి ప్రయాణిస్తున్నట్టుంటుంది. పాత పేజీల్లో కూడా కొత్త ఆలోచనలు దొరుకుతాయి.', english: 'Old books have a special atmosphere: softened pages, worn edges and illustrations from another time. There is always something new to find between familiar covers.', caption: 'కాలం మారినా కథల మాయ మారదు.' },
  { id: 'telugu', label: 'Telugu roots', title: 'నా భాష. నా మూలాలు.', text: 'తెలుగు నా మనసుకు దగ్గరైన భాష. కథలైనా, కొత్త సాంకేతిక విషయాలైనా మన భాషలో చెప్పినప్పుడు మరింత దగ్గరవుతాయి. నేర్చుకున్న విషయాలను తెలుగులో పంచుకోవడం నాకు ఇష్టం. నా మూలాలు నా ప్రయాణంలో భాగమే.', english: 'Telugu is close to my heart. Sharing what I learn in my language connects my roots with my curiosity about technology.', caption: 'మన భాషలో చెప్పుకుంటే మరింత మనదవుతుంది.' },
];

export function bookWindow(index, single, length = storyPages.length) {
  const safe = Math.max(0, Math.min(index, length - 1));
  const start = single ? safe : safe - safe % 2;
  return single ? [start] : [start, start + 1].filter(n => n < length);
}
export function turnBook(index, direction, single, length = storyPages.length) {
  const start = bookWindow(index, single, length)[0];
  const last = single ? length - 1 : Math.floor((length - 1) / 2) * 2;
  return Math.max(0, Math.min(last, start + direction * (single ? 1 : 2)));
}

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './RegisterLanding.css';
import indOceanxMainLogo from '../assets/ind-oceanx-main-logo.png';

const languages = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'gu', label: 'ગુજરાતી' },
  { code: 'ml', label: 'മലയാളം' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'mr', label: 'मराठी' },
];

function RegisterLanding() {
  const navigate = useNavigate();
  const [selectedLang, setSelectedLang] = useState('en');
  const [showModal, setShowModal] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  // ✅ Add translations for all langs
  const translations = {
    en: {
      heading: 'Real-time Integrated Platform for Crowdsourced Ocean Hazard Reporting and Social Media Analytics',
      citizenBtn: 'Join as Citizen Reporter',
      controlBtn: 'Access Control Center',
      subtitle: 'Dynamic Disaster Reporting Platform',
      desc: 'Connecting citizens and emergency responders through AI-powered reporting, interactive mapping, and intelligent hotspot generation for faster disaster response.',
      features: ['Real-time Location Tracking', 'Community driven Reporting', 'AI powered Alert System'],
      selectLang: 'Select Language',
      citizenPortal: 'Citizens Portal',
      citizenList: [
        'Report disasters with photo, video, and audio evidence',
        'View real-time disaster hotspots and alerts on interactive maps',
        'Access multilingual support and accessibility features',
        'Help your neighborhood with prompt and accurate alerts',
      ],
      controlPortal: 'Disaster Control Center',
      controlList: [
        'Manage and verify incoming disaster reports with AI scoring',
        'Monitor clustered hotspots and coordinate response efforts',
        'Track social media trends with NLP-powered filtering',
        'Generate downloadable reports and analytics',
      ],
      emergency: 'For immediate emergencies, please call your local emergency services (112, 100, 108)',
      modalCitizen: 'Welcome! You are about to join as a Citizen Reporter. You will be able to report hazards and help your community.',
      modalControl: 'Welcome! You are about to access the Disaster Control Center. You will be able to manage reports and coordinate response.',
      logo: 'INDIAN OCEAN REPORT',
    },
    hi: {
      heading: 'रीयल-टाइम एकीकृत प्लेटफ़ॉर्म: भीड़-स्रोत महासागर खतरे की रिपोर्टिंग और सोशल मीडिया विश्लेषण',
      citizenBtn: 'नागरिक रिपोर्टर के रूप में शामिल हों',
      controlBtn: 'कंट्रोल सेंटर एक्सेस करें',
      subtitle: 'डायनामिक डिजास्टर रिपोर्टिंग प्लेटफ़ॉर्म',
      desc: 'नागरिकों और आपातकालीन उत्तरदाताओं को एआई-संचालित रिपोर्टिंग, इंटरैक्टिव मैपिंग और इंटेलिजेंट हॉटस्पॉट जनरेशन के माध्यम से तेज़ आपदा प्रतिक्रिया के लिए जोड़ना।',
      features: ['रीयल-टाइम लोकेशन ट्रैकिंग', 'समुदाय संचालित रिपोर्टिंग', 'एआई संचालित अलर्ट सिस्टम'],
      selectLang: 'भाषा चुनें',
      citizenPortal: 'नागरिक पोर्टल',
      citizenList: [
        'फोटो, वीडियो और ऑडियो साक्ष्य के साथ आपदाओं की रिपोर्ट करें',
        'इंटरएक्टिव मानचित्रों पर रीयल-टाइम आपदा हॉटस्पॉट और अलर्ट देखें',
        'बहुभाषी समर्थन और पहुंच सुविधाएं प्राप्त करें',
        'अपने पड़ोस की त्वरित और सटीक अलर्ट के साथ मदद करें',
      ],
      controlPortal: 'आपदा नियंत्रण केंद्र',
      controlList: [
        'एआई स्कोरिंग के साथ आने वाली आपदा रिपोर्टों का प्रबंधन और सत्यापन करें',
        'समूहित हॉटस्पॉट्स की निगरानी करें और प्रतिक्रिया प्रयासों का समन्वय करें',
        'सोशल मीडिया रुझानों को एनएलपी-आधारित फ़िल्टरिंग के साथ ट्रैक करें',
        'डाउनलोड करने योग्य रिपोर्ट और विश्लेषण उत्पन्न करें',
      ],
      emergency: 'तत्काल आपातकाल के लिए, कृपया अपनी स्थानीय आपातकालीन सेवाओं (112, 100, 108) को कॉल करें',
      modalCitizen: 'स्वागत है! आप नागरिक रिपोर्टर के रूप में शामिल होने वाले हैं। आप खतरों की रिपोर्ट कर सकेंगे और अपने समुदाय की मदद कर सकेंगे।',
      modalControl: 'स्वागत है! आप आपदा नियंत्रण केंद्र का उपयोग करने वाले हैं। आप रिपोर्टों का प्रबंधन और प्रतिक्रिया का समन्वय कर सकेंगे।',
      logo: 'इंडियन ओज़ियन रिपोर्ट',
    },
    ta: {
      heading: 'रीयल-ടൈം ഏകീകൃത പ്ലാറ്റ്‌ഫോം: ക്രൗഡ്‌സോഴ്സഡ് സമുദ്ര അപകട റിപ്പോർട്ടിംഗും സോഷ്യൽ മീഡിയ വിശകലനവും',
      citizenBtn: 'നാഗരിക റിപ്പോർട്ടറായി ചേരുക',
      controlBtn: 'കൺട്രോൾ സെന്റർ ആക്‌സസ് ചെയ്യുക',
      subtitle: 'ഡൈനാമിക് ദുരന്ത റിപ്പോർട്ടിംഗ് പ്ലാറ്റ്‌ഫോം',
      desc: 'നാഗരികർക്കും അടിയന്തര പ്രതികരണ സംഘങ്ങൾക്കും എഐ-ഓടുന്ന റിപ്പോർട്ടിംഗ്, ഇന്ററാക്ടീവ് മാപ്പിംഗ്, ഇന്റലിജന്റ് ഹോട്ട്‌സ്‌പോട്ട് ജനറേഷൻ എന്നിവ വഴി വേഗത്തിൽ ദുരന്ത പ്രതികരണത്തിന് ബന്ധിപ്പിക്കുന്നു.',
      features: ['റിയൽ-ടൈം ലൊക്കേഷൻ ട്രാക്കിംഗ്', 'കമ്മ്യൂണിറ്റി നേതൃത്വത്തിലുള്ള റിപ്പോർട്ടിംഗ്', 'എഐ അധിഷ്ഠിത അലർട്ട് സിസ്റ്റം'],
      selectLang: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
      citizenPortal: 'സിറ്റിസൺ പോർട്ടൽ',
      citizenList: [
        'ഫോട്ടോ, വീഡിയോ, ഓഡിയോ തെളിവുകളോടെ ദുരന്തങ്ങൾ റിപ്പോർട്ട് ചെയ്യുക',
        'ഇന്ററാക്ടീവ് മാപ്പുകളിൽ റിയൽ-ടൈം ദുരന്ത ഹോട്ട്‌സ്‌പോട്ടുകളും അലർട്ടുകളും കാണുക',
        'ബഹുഭാഷാ പിന്തുണയും ആക്‌സസിബിലിറ്റി സവിശേഷതകളും ലഭിക്കുക',
        'നിങ്ങളുടെ അയൽക്കാരെ വേഗത്തിലും കൃത്യമായ അലർട്ടുകളോടെയും സഹായിക്കുക',
      ],
      controlPortal: 'ദുരന്ത നിയന്ത്രണ കേന്ദ്രം',
      controlList: [
        'AI സ്കോറിംഗ് ഉപയോഗിച്ച് വരുന്ന ദുരന്ത റിപ്പോർട്ടുകൾ മാനേജ് ചെയ്യുക, പരിശോധിക്കുക',
        'ക്ലസ്റ്റർ ചെയ്ത ഹോട്ട്‌സ്‌പോട്ടുകൾ നിരീക്ഷിക്കുക, പ്രതികരണ ശ്രമങ്ങൾ ഏകോപിപ്പിക്കുക',
        'NLP അധിഷ്ഠിത ഫിൽറ്ററിംഗ് ഉപയോഗിച്ച് സോഷ്യൽ മീഡിയ ട്രെൻഡുകൾ ട്രാക്കുചെയ്യുക',
        'ഡൗൺലോഡ് ചെയ്യാവുന്ന റിപ്പോർട്ടുകളും വിശകലനങ്ങളും സൃഷ്ടിക്കുക',
      ],
      emergency: 'അടിയന്തര സാഹചര്യങ്ങൾക്ക്, നിങ്ങളുടെ പ്രാദേശിക അടിയന്തര സേവനങ്ങളിൽ (112, 100, 108) വിളിക്കുക',
      modalCitizen: 'സ്വാഗതം! നിങ്ങൾ സിറ്റിസൺ റിപ്പോർട്ടറായി ചേരാൻ പോകുന്നു. നിങ്ങൾക്ക് അപകടങ്ങൾ റിപ്പോർട്ട് ചെയ്യാനും നിങ്ങളുടെ സമൂഹത്തെ സഹായിക്കാനും കഴിയും.',
      modalControl: 'സ്വാഗതം! നിങ്ങൾ ദുരന്ത നിയന്ത്രണ കേന്ദ്രം ആക്‌സസ് ചെയ്യാൻ പോകുന്നു. നിങ്ങൾക്ക് റിപ്പോർട്ടുകൾ മാനേജ് ചെയ്യാനും പ്രതികരണത്തെ ഏകോപിപ്പിക്കാനും കഴിയും.',
      logo: 'ഇന്ത്യൻ ഓഷ്യൻ റിപ്പോർട്ട്',
    },
    te: {
  heading: 'రియల్-టైమ్ సమగ్ర వేదిక: క్రౌడ్‌సోర్స్ చేసిన సముద్ర ప్రమాద నివేదికలు మరియు సోషల్ మీడియా విశ్లేషణ',
  citizenBtn: 'పౌర రిపోర్టర్‌గా చేరండి',
  controlBtn: 'కంట్రోల్ సెంటర్ యాక్సెస్ చేయండి',
  subtitle: 'డైనమిక్ డిజాస్టర్ రిపోర్టింగ్ ప్లాట్‌ఫారమ్',
  desc: 'పౌరులు మరియు అత్యవసర స్పందన బృందాలను AI ఆధారిత రిపోర్టింగ్, ఇంటరాక్టివ్ మ్యాపింగ్ మరియు ఇంటెలిజెంట్ హాట్‌స్పాట్ తరం ద్వారా వేగవంతమైన విపత్తు స్పందన కోసం కలుపుతుంది.',
  features: ['రియల్-టైమ్ లొకేషన్ ట్రాకింగ్', 'కమ్యూనిటీ ఆధారిత రిపోర్టింగ్', 'AI ఆధారిత అలర్ట్ సిస్టమ్'],
  selectLang: 'భాషను ఎంచుకోండి',
  citizenPortal: 'పౌరుల పోర్టల్',
  citizenList: [
    'ఫోటో, వీడియో మరియు ఆడియో సాక్ష్యాలతో విపత్తులను నివేదించండి',
    'ఇంటరాక్టివ్ మ్యాప్స్‌లో రియల్-టైమ్ విపత్తు హాట్‌స్పాట్‌లు మరియు అలర్ట్‌లను చూడండి',
    'బహుభాషా మద్దతు మరియు ప్రాప్యత లక్షణాలను పొందండి',
    'మీ పొరుగువారికి త్వరిత మరియు ఖచ్చితమైన అలర్ట్‌లతో సహాయం చేయండి',
  ],
  controlPortal: 'విపత్తు నియంత్రణ కేంద్రం',
  controlList: [
    'AI స్కోరింగ్‌తో వచ్చే విపత్తు నివేదికలను నిర్వహించండి మరియు ధృవీకరించండి',
    'క్లస్టర్ చేసిన హాట్‌స్పాట్‌లను పర్యవేక్షించండి మరియు స్పందన ప్రయత్నాలను సమన్వయం చేయండి',
    'NLP ఆధారిత ఫిల్టరింగ్‌తో సోషల్ మీడియా ట్రెండ్‌లను ట్రాక్ చేయండి',
    'డౌన్‌లోడ్ చేయదగిన నివేదికలు మరియు విశ్లేషణలను రూపొందించండి',
  ],
  emergency: 'తక్షణ అత్యవసర పరిస్థితుల కోసం, దయచేసి మీ స్థానిక అత్యవసర సేవలకు కాల్ చేయండి (112, 100, 108)',
  modalCitizen: 'స్వాగతం! మీరు పౌర రిపోర్టర్‌గా చేరబోతున్నారు. మీరు ప్రమాదాలను నివేదించి మీ సమాజానికి సహాయం చేయవచ్చు.',
  modalControl: 'స్వాగతం! మీరు విపత్తు నియంత్రణ కేంద్రాన్ని యాక్సెస్ చేయబోతున్నారు. మీరు నివేదికలను నిర్వహించి స్పందనను సమన్వయం చేయవచ్చు.',
  logo: 'ఇండియన్ ఓషన్ రిపోర్ట్',
},

gu: {
  heading: 'રિયલ-ટાઈમ સંકલિત પ્લેટફોર્મ: ક્રાઉડસોર્સ્ડ સમુદ્ર ખતરા રિપોર્ટિંગ અને સોશિયલ મીડિયા એનાલિટિક્સ',
  citizenBtn: 'નાગરિક રિપોર્ટર તરીકે જોડાઓ',
  controlBtn: 'કન્ટ્રોલ સેન્ટર ઍક્સેસ કરો',
  subtitle: 'ડાયનામિક ડિઝાસ્ટર રિપોર્ટિંગ પ્લેટફોર્મ',
  desc: 'નાગરિકો અને આપત્તિ પ્રતિસાદકર્તાઓને AI સંચાલિત રિપોર્ટિંગ, ઇન્ટરેક્ટિવ મેપિંગ અને ઇન્ટેલિજન્ટ હોટસ્પોટ જનરેશન દ્વારા ઝડપી આપત્તિ પ્રતિસાદ માટે જોડે છે.',
  features: ['રિયલ-ટાઈમ લોકેશન ટ્રેકિંગ', 'કમ્યુનિટી ચલિત રિપોર્ટિંગ', 'AI સંચાલિત એલર્ટ સિસ્ટમ'],
  selectLang: 'ભાષા પસંદ કરો',
  citizenPortal: 'નાગરિક પોર્ટલ',
  citizenList: [
    'ફોટો, વિડિઓ અને ઑડિઓ પુરાવા સાથે આપત્તિઓની જાણ કરો',
    'ઇન્ટરેક્ટિવ નકશા પર રિયલ-ટાઈમ આપત્તિ હોટસ્પોટ્સ અને એલર્ટ જુઓ',
    'બહુભાષી સપોર્ટ અને એક્સેસિબિલિટી ફીચર્સ મેળવો',
    'તમારા પાડોશીઓને ઝડપી અને સચોટ એલર્ટ્સ સાથે મદદ કરો',
  ],
  controlPortal: 'આપત્તિ કન્ટ્રોલ સેન્ટર',
  controlList: [
    'AI સ્કોરિંગ સાથે આવતા આપત્તિ રિપોર્ટ્સ મેનેજ કરો અને ચકાસો',
    'ક્લસ્ટર્ડ હોટસ્પોટ્સનું મોનિટર કરો અને પ્રતિસાદ પ્રયાસોનું સંકલન કરો',
    'NLP આધારિત ફિલ્ટરિંગ સાથે સોશિયલ મીડિયા ટ્રેન્ડ્સ ટ્રેક કરો',
    'ડાઉનલોડ કરી શકાય તેવી રિપોર્ટ્સ અને એનાલિટિક્સ જનરેટ કરો',
  ],
  emergency: 'તાત્કાલિક આપત્તિ માટે, કૃપા કરીને તમારી સ્થાનિક આપત્તિ સેવાઓ (112, 100, 108) પર કોલ કરો',
  modalCitizen: 'સ્વાગત છે! તમે નાગરિક રિપોર્ટર તરીકે જોડાવા જઈ રહ્યા છો. તમે ખતરાઓની જાણ કરી શકશો અને તમારા સમુદાયને મદદ કરી શકશો.',
  modalControl: 'સ્વાગત છે! તમે આપત્તિ કન્ટ્રોલ સેન્ટર ઍક્સેસ કરવા જઈ રહ્યા છો. તમે રિપોર્ટ્સ મેનેજ કરી શકશો અને પ્રતિસાદનું સંકલન કરી શકશો.',
  logo: 'ઇન્ડિયન ઓશન રિપોર્ટ',
},

ml: {
  heading: 'റിയൽ-ടൈം ഏകീകൃത പ്ലാറ്റ്‌ഫോം: ക്രൗഡ്‌സോഴ്സഡ് സമുദ്ര അപകട റിപ്പോർട്ടിംഗും സോഷ്യൽ മീഡിയ വിശകലനവും',
  citizenBtn: 'സിറ്റിസൺ റിപ്പോർട്ടറായി ചേരുക',
  controlBtn: 'കൺട്രോൾ സെന്റർ ആക്‌സസ് ചെയ്യുക',
  subtitle: 'ഡൈനാമിക് ദുരന്ത റിപ്പോർട്ടിംഗ് പ്ലാറ്റ്‌ഫോം',
  desc: 'AI-ഓടു പ്രവർത്തിക്കുന്ന റിപ്പോർട്ടിംഗ്, ഇന്ററാക്ടീവ് മാപ്പിംഗ്, ഇന്റലിജന്റ് ഹോട്ട്‌സ്‌പോട്ട് ജനറേഷൻ എന്നിവ വഴി പൗരന്മാരെയും അടിയന്തര പ്രതികരണ സംഘങ്ങളെയും വേഗത്തിൽ ബന്ധിപ്പിക്കുന്നു.',
  features: ['റിയൽ-ടൈം ലൊക്കേഷൻ ട്രാക്കിംഗ്', 'കമ്മ്യൂണിറ്റി നേതൃത്വം നൽകിയ റിപ്പോർട്ടിംഗ്', 'AI അധിഷ്ഠിത അലർട്ട് സിസ്റ്റം'],
  selectLang: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
  citizenPortal: 'സിറ്റിസൺ പോർട്ടൽ',
  citizenList: [
    'ഫോട്ടോ, വീഡിയോ, ഓഡിയോ തെളിവുകളോടെ ദുരന്തങ്ങൾ റിപ്പോർട്ട് ചെയ്യുക',
    'ഇന്ററാക്ടീവ് മാപ്പുകളിൽ റിയൽ-ടൈം ദുരന്ത ഹോട്ട്‌സ്‌പോട്ടുകളും അലർട്ടുകളും കാണുക',
    'ബഹുഭാഷാ പിന്തുണയും ആക്‌സസിബിലിറ്റി സവിശേഷതകളും ലഭിക്കുക',
    'നിങ്ങളുടെ അയൽക്കാരെ വേഗത്തിലും കൃത്യമായ അലർട്ടുകളോടെയും സഹായിക്കുക',
  ],
  controlPortal: 'ദുരന്ത നിയന്ത്രണ കേന്ദ്രം',
  controlList: [
    'AI സ്കോറിംഗ് ഉപയോഗിച്ച് വരുന്ന ദുരന്ത റിപ്പോർട്ടുകൾ മാനേജ് ചെയ്യുക, പരിശോധിക്കുക',
    'ക്ലസ്റ്റർ ചെയ്ത ഹോട്ട്‌സ്‌പോട്ടുകൾ നിരീക്ഷിക്കുക, പ്രതികരണ ശ്രമങ്ങൾ ഏകോപിപ്പിക്കുക',
    'NLP അധിഷ്ഠിത ഫിൽറ്ററിംഗ് ഉപയോഗിച്ച് സോഷ്യൽ മീഡിയ ട്രെൻഡുകൾ ട്രാക്കുചെയ്യുക',
    'ഡൗൺലോഡ് ചെയ്യാവുന്ന റിപ്പോർട്ടുകളും വിശകലനങ്ങളും സൃഷ്ടിക്കുക',
  ],
  emergency: 'അടിയന്തര സാഹചര്യങ്ങൾക്ക്, നിങ്ങളുടെ പ്രാദേശിക അടിയന്തര സേവനങ്ങളിൽ (112, 100, 108) വിളിക്കുക',
  modalCitizen: 'സ്വാഗതം! നിങ്ങൾ സിറ്റിസൺ റിപ്പോർട്ടറായി ചേരാൻ പോകുന്നു. നിങ്ങൾക്ക് അപകടങ്ങൾ റിപ്പോർട്ട് ചെയ്യാനും നിങ്ങളുടെ സമൂഹത്തെ സഹായിക്കാനും കഴിയും.',
  modalControl: 'സ്വാഗതം! നിങ്ങൾ ദുരന്ത നിയന്ത്രണ കേന്ദ്രം ആക്‌സസ് ചെയ്യാൻ പോകുന്നു. നിങ്ങൾക്ക് റിപ്പോർട്ടുകൾ മാനേജ് ചെയ്യാനും പ്രതികരണത്തെ ഏകോപിപ്പിക്കാനും കഴിയും.',
  logo: 'ഇന്ത്യൻ ഓഷ്യൻ റിപ്പോർട്ട്',
},

kn: {
  heading: 'ರಿಯಲ್-ಟೈಮ್ ಏಕೀಕೃತ ವೇದಿಕೆ: ಜನಸಾಮಾನ್ಯರಿಂದ ಸಾಗರ ಅಪಾಯ ವರದಿ ಮತ್ತು ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮ ವಿಶ್ಲೇಷಣೆ',
  citizenBtn: 'ನಾಗರಿಕ ವರದಿಗಾರರಾಗಿ ಸೇರಿ',
  controlBtn: 'ನಿಯಂತ್ರಣ ಕೇಂದ್ರ ಪ್ರವೇಶಿಸಿ',
  subtitle: 'ಡೈನಾಮಿಕ್ ವಿಪತ್ತು ವರದಿ ವೇದಿಕೆ',
  desc: 'AI ಆಧಾರಿತ ವರದಿ, ಸಂವಹನಾತ್ಮಕ ನಕ್ಷೆ ಮತ್ತು ಬುದ್ಧಿವಂತ ಹಾಟ್‌ಸ್ಪಾಟ್ ನಿರ್ಮಾಣದ ಮೂಲಕ ನಾಗರಿಕರು ಮತ್ತು ತುರ್ತು ಪ್ರತಿಕ್ರಿಯಾತ್ಮಕರನ್ನು ವೇಗವಾಗಿ ಸಂಪರ್ಕಿಸುತ್ತದೆ.',
  features: ['ರಿಯಲ್-ಟೈಮ್ ಲೊಕೇಶನ್ ಟ್ರ್ಯಾಕಿಂಗ್', 'ಸಮುದಾಯ ಚಾಲಿತ ವರದಿ', 'AI ಆಧಾರಿತ ಎಚ್ಚರಿಕಾ ವ್ಯವಸ್ಥೆ'],
  selectLang: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
  citizenPortal: 'ನಾಗರಿಕರ ಪೋರ್ಟಲ್',
  citizenList: [
    'ಫೋಟೋ, ವೀಡಿಯೊ ಮತ್ತು ಆಡಿಯೊ ಸಾಕ್ಷಿಗಳೊಂದಿಗೆ ವಿಪತ್ತುಗಳನ್ನು ವರದಿ ಮಾಡಿ',
    'ಸಂವಹನಾತ್ಮಕ ನಕ್ಷೆಗಳಲ್ಲಿ ರಿಯಲ್-ಟೈಮ್ ವಿಪತ್ತು ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳು ಮತ್ತು ಎಚ್ಚರಿಕೆಗಳನ್ನು ನೋಡಿ',
    'ಬಹುಭಾಷಾ ಬೆಂಬಲ ಮತ್ತು ಪ್ರವೇಶ ಸೌಲಭ್ಯಗಳನ್ನು ಪಡೆಯಿರಿ',
    'ನಿಮ್ಮ ನೆರೆಹೊರೆಯವರಿಗೆ ವೇಗವಾಗಿ ಮತ್ತು ಖಚಿತವಾದ ಎಚ್ಚರಿಕೆಗಳ ಮೂಲಕ ಸಹಾಯ ಮಾಡಿ',
  ],
  controlPortal: 'ವಿಪತ್ತು ನಿಯಂತ್ರಣ ಕೇಂದ್ರ',
  controlList: [
    'AI ಸ್ಕೋರಿಂಗ್‌ನೊಂದಿಗೆ ಬರುವ ವಿಪತ್ತು ವರದಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ ಮತ್ತು ಪರಿಶೀಲಿಸಿ',
    'ಗುಂಪುಗೊಂಡ ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳನ್ನು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಿ ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಸಮನ್ವಯಿಸಿ',
    'NLP ಆಧಾರಿತ ಫಿಲ್ಟರಿಂಗ್‌ನೊಂದಿಗೆ ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮ ಪ್ರವೃತ್ತಿಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
    'ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದಾದ ವರದಿಗಳು ಮತ್ತು ವಿಶ್ಲೇಷಣೆಗಳನ್ನು ಸೃಷ್ಟಿಸಿ',
  ],
  emergency: 'ತುರ್ತು ಪರಿಸ್ಥಿತಿಗಳಿಗೆ, ದಯವಿಟ್ಟು ನಿಮ್ಮ ಸ್ಥಳೀಯ ತುರ್ತು ಸೇವೆಗಳಿಗೆ (112, 100, 108) ಕರೆಮಾಡಿ',
  modalCitizen: 'ಸ್ವಾಗತ! ನೀವು ನಾಗರಿಕ ವರದಿಗಾರರಾಗಿ ಸೇರಲು ಹೋಗುತ್ತಿದ್ದೀರಿ. ನೀವು ಅಪಾಯಗಳನ್ನು ವರದಿ ಮಾಡಬಹುದು ಮತ್ತು ನಿಮ್ಮ ಸಮುದಾಯಕ್ಕೆ ಸಹಾಯ ಮಾಡಬಹುದು.',
  modalControl: 'ಸ್ವಾಗತ! ನೀವು ವಿಪತ್ತು ನಿಯಂತ್ರಣ ಕೇಂದ್ರವನ್ನು ಪ್ರವೇಶಿಸಲು ಹೋಗುತ್ತಿದ್ದೀರಿ. ನೀವು ವರದಿಗಳನ್ನು ನಿರ್ವಹಿಸಬಹುದು ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಸಮನ್ವಯಿಸಬಹುದು.',
  logo: 'ಇಂಡಿಯನ್ ಓಷನ್ ರಿಪೋರ್ಟ್',
},

mr: {
  heading: 'रिअल-टाइम एकात्मिक व्यासपीठ: क्राउडसोर्स्ड महासागर धोका अहवाल आणि सोशल मीडिया विश्लेषण',
  citizenBtn: 'नागरिक रिपोर्टर म्हणून सामील व्हा',
  controlBtn: 'कंट्रोल सेंटर प्रवेश करा',
  subtitle: 'डायनॅमिक डिसास्टर रिपोर्टिंग प्लॅटफॉर्म',
  desc: 'नागरिक आणि आपत्कालीन प्रतिसादकर्त्यांना AI-चालित रिपोर्टिंग, इंटरॅक्टिव्ह मॅपिंग आणि इंटेलिजेंट हॉटस्पॉट जनरेशनद्वारे जलद आपत्ती प्रतिसादासाठी जोडते.',
  features: ['रिअल-टाइम लोकेशन ट्रॅकिंग', 'कम्युनिटी-चालित रिपोर्टिंग', 'AI-चालित अलर्ट सिस्टम'],
  selectLang: 'भाषा निवडा',
  citizenPortal: 'नागरिक पोर्टल',
  citizenList: [
    'फोटो, व्हिडिओ आणि ऑडिओ पुराव्यासह आपत्तींचा अहवाल द्या',
    'इंटरॅक्टिव्ह नकाशांवर रिअल-टाइम आपत्ती हॉटस्पॉट्स आणि अलर्ट पहा',
    'बहुभाषिक समर्थन आणि प्रवेशयोग्यता वैशिष्ट्ये मिळवा',
    'तुमच्या शेजाऱ्यांना जलद आणि अचूक अलर्टसह मदत करा',
  ],
  controlPortal: 'आपत्ती नियंत्रण केंद्र',
  controlList: [
    'AI स्कोअरिंगसह येणाऱ्या आपत्ती अहवालांचे व्यवस्थापन आणि सत्यापन करा',
    'क्लस्टर केलेल्या हॉटस्पॉट्सचे निरीक्षण करा आणि प्रतिसाद प्रयत्नांचे समन्वय करा',
    'NLP-आधारित फिल्टरिंगसह सोशल मीडिया ट्रेंड ट्रॅक करा',
    'डाउनलोड करण्यायोग्य अहवाल आणि विश्लेषण तयार करा',
  ],
  emergency: 'तातडीच्या आपत्कालीन परिस्थितीसाठी, कृपया आपल्या स्थानिक आपत्कालीन सेवांना कॉल करा (112, 100, 108)',
  modalCitizen: 'स्वागत आहे! आपण नागरिक रिपोर्टर म्हणून सामील होणार आहात. आपण धोके नोंदवू शकता आणि आपल्या समुदायाला मदत करू शकता.',
  modalControl: 'स्वागत आहे! आपण आपत्ती नियंत्रण केंद्रात प्रवेश करणार आहात. आपण अहवालांचे व्यवस्थापन करू शकता आणि प्रतिसादाचे समन्वय करू शकता.',
  logo: 'इंडियन ओशन रिपोर्ट',
},

  };

  const t = translations[selectedLang] || translations['en'];

  // ✅ Voice simulation (map to correct BCP-47 codes)
  const speakText = (langCode) => {
    const textMap = {
      en: 'Welcome to INDIAN OCEAN REPORT, your disaster response network.',
      hi: 'INDIAN OCEAN REPORT में आपका स्वागत है, आपकी आपदा प्रतिक्रिया नेटवर्क।',
      ta: 'INDIAN OCEAN REPORT இல் உங்களை வரவேற்கிறோம், உங்கள் பேரழிவு பதிலளிப்பு வலைப்பின்னல்.',
      te: 'INDIAN OCEAN REPORT కు స్వాగతం, మీ విపత్తు స్పందన నెట్‌వర్క్.',
      gu: 'INDIAN OCEAN REPORT માં આપનું સ્વાગત છે, આપનું આપત્તિ પ્રતિસાદ નેટવર્ક.',
      ml: 'INDIAN OCEAN REPORT-ലേക്ക് സ്വാഗതം, നിങ്ങളുടെ ദുരന്ത പ്രതികരണ നെറ്റ്‌വർക്ക്.',
      kn: 'INDIAN OCEAN REPORT ಗೆ ಸ್ವಾಗತ, ನಿಮ್ಮ ವಿಪತ್ತು ಪ್ರತಿಕ್ರಿಯೆ ಜಾಲ.',
      mr: 'INDIAN OCEAN REPORT मध्ये आपले स्वागत आहे, आपले आपत्ती प्रतिसाद नेटवर्क.',
    };
    const langMap = {
      en: 'en-IN',
      hi: 'hi-IN',
      ta: 'ta-IN',
      te: 'te-IN',
      gu: 'gu-IN',
      ml: 'ml-IN',
      kn: 'kn-IN',
      mr: 'mr-IN',
    };

    const utter = new window.SpeechSynthesisUtterance(textMap[langCode] || textMap['en']);
    utter.lang = langMap[langCode] || 'en-IN';
    setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    window.speechSynthesis.cancel(); // stop previous speech if switching fast
    window.speechSynthesis.speak(utter);
  };

  // ✅ Auto-speak whenever selectedLang changes
  useEffect(() => {
    speakText(selectedLang);
  }, [selectedLang]);
  return (
    <div className="register-landing">
      <header className="register-header">
        <div className="logo-title">
          <img src={indOceanxMainLogo} alt="IND-OCEANX Logo" style={{ width: 54, height: 'auto', verticalAlign: 'middle', marginRight: 12 }} />
          <h1 style={{ display: 'inline-block', verticalAlign: 'middle' }}>{t.logo}</h1>
        </div>
        <div className="lang-dropdown">
          <select value={selectedLang} onChange={e => setSelectedLang(e.target.value)}>
            {languages.map(lang => (
              <option key={lang.code} value={lang.code}>{lang.label}</option>
            ))}
          </select>
        </div>
      </header>
      <main className="register-main">
        <h2>{t.heading}</h2>
        <p className="desc">{t.desc}</p>
        <div className="features-row">
          <span data-tooltip="Track your location in real time">📍 {t.features[0]}</span>
          <span data-tooltip="Report incidents and help your community">👥 {t.features[1]}</span>
          <span data-tooltip="AI alerts for faster response">🤖 {t.features[2]}</span>
        </div>

        <div className="lang-select">
          <span className="lang-label">{t.selectLang}</span>
          <div className="lang-grid">
            {languages.map(lang => (
              <button
                key={lang.code}
                className={`lang-btn${selectedLang === lang.code ? ' selected' : ''}`}
                onClick={() => setSelectedLang(lang.code)}
              >
                {lang.label}
              </button>
            ))}
            <button
              className={`lang-btn speak-btn${speaking ? ' speaking' : ''}`}
              onClick={() => speakText(selectedLang)}
            >
              {speaking ? '🔊 Speaking...' : '🔊 Voice Simulation'}
            </button>
          </div>
        </div>

        <div className="portal-row">
          <div className="portal citizen">
            <h3>{t.citizenPortal}</h3>
            <ul>
              {t.citizenList.map((item, idx) => <li key={idx}>{item}</li>)}
            </ul>
            <button
              className="portal-btn citizen-btn"
              onClick={e => {
                e.currentTarget.disabled = true;
                e.currentTarget.innerHTML = '<span class="spinner"></span> Redirecting...';
                setTimeout(() => navigate('/citizen-login'), 700);
              }}
              tabIndex={0}
              aria-label={t.citizenBtn}
            >{t.citizenBtn}</button>
          </div>
          <div className="portal control">
            <h3>{t.controlPortal}</h3>
            <ul>
              {t.controlList.map((item, idx) => <li key={idx}>{item}</li>)}
            </ul>
            <button
              className="portal-btn control-btn"
              onClick={() => navigate('/control-center-login')}
              tabIndex={0}
              aria-label={t.controlBtn}
            >{t.controlBtn}</button>
          </div>
        </div>

        <div className="emergency-bar">
          {t.emergency}
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)} tabIndex={0} aria-modal="true" role="dialog">
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <h3>{t.citizenBtn}</h3>
              <p>{t.modalCitizen}</p>
              <button onClick={() => setShowModal(false)} style={{ marginTop: '12px' }} tabIndex={0} aria-label="Close modal">Close</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default RegisterLanding;

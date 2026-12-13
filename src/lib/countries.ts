// Every African country goMarket supports, with its regions, phone dialing
// code and local currency. To add or rename a region, edit the list below.
//
// `trunk` is the digit people dial before a local number inside the country
// (for example the 0 in Nigeria's 0803...). It is dropped when the number is
// written internationally. Countries where the leading 0 is part of the
// number itself (for example Côte d'Ivoire) have an empty trunk.

export interface Country {
  code: string; // ISO 3166-1 alpha-2
  name: string;
  flag: string;
  dial: string; // international dialing code, digits only
  trunk: '0' | '';
  currency: string; // ISO 4217 code
  symbol: string; // what buyers see next to a price
  regionLabel: string; // what the country calls its regions
  regions: string[];
}

export const COUNTRIES: Country[] = [
  {
    code: 'DZ', name: 'Algeria', flag: '🇩🇿', dial: '213', trunk: '0', currency: 'DZD', symbol: 'DA ', regionLabel: 'Province',
    regions: ['Adrar', 'Chlef', 'Laghouat', 'Oum El Bouaghi', 'Batna', 'Béjaïa', 'Biskra', 'Béchar', 'Blida', 'Bouira', 'Tamanrasset', 'Tébessa', 'Tlemcen', 'Tiaret', 'Tizi Ouzou', 'Algiers', 'Djelfa', 'Jijel', 'Sétif', 'Saïda', 'Skikda', 'Sidi Bel Abbès', 'Annaba', 'Guelma', 'Constantine', 'Médéa', 'Mostaganem', "M'Sila", 'Mascara', 'Ouargla', 'Oran', 'El Bayadh', 'Illizi', 'Bordj Bou Arréridj', 'Boumerdès', 'El Tarf', 'Tindouf', 'Tissemsilt', 'El Oued', 'Khenchela', 'Souk Ahras', 'Tipaza', 'Mila', 'Aïn Defla', 'Naâma', 'Aïn Témouchent', 'Ghardaïa', 'Relizane', 'Timimoun', 'Bordj Badji Mokhtar', 'Ouled Djellal', 'Béni Abbès', 'In Salah', 'In Guezzam', 'Touggourt', 'Djanet', "El M'Ghair", 'El Meniaa'],
  },
  {
    code: 'AO', name: 'Angola', flag: '🇦🇴', dial: '244', trunk: '', currency: 'AOA', symbol: 'Kz ', regionLabel: 'Province',
    regions: ['Bengo', 'Benguela', 'Bié', 'Cabinda', 'Cuando Cubango', 'Cuanza Norte', 'Cuanza Sul', 'Cunene', 'Huambo', 'Huíla', 'Luanda', 'Lunda Norte', 'Lunda Sul', 'Malanje', 'Moxico', 'Namibe', 'Uíge', 'Zaire'],
  },
  {
    code: 'BJ', name: 'Benin', flag: '🇧🇯', dial: '229', trunk: '', currency: 'XOF', symbol: 'CFA ', regionLabel: 'Department',
    regions: ['Alibori', 'Atakora', 'Atlantique', 'Borgou', 'Collines', 'Couffo', 'Donga', 'Littoral (Cotonou)', 'Mono', 'Ouémé', 'Plateau', 'Zou'],
  },
  {
    code: 'BW', name: 'Botswana', flag: '🇧🇼', dial: '267', trunk: '', currency: 'BWP', symbol: 'P', regionLabel: 'District',
    regions: ['Central', 'Chobe', 'Ghanzi', 'Kgalagadi', 'Kgatleng', 'Kweneng', 'North-East', 'North-West', 'South-East', 'Southern', 'Gaborone', 'Francistown'],
  },
  {
    code: 'BF', name: 'Burkina Faso', flag: '🇧🇫', dial: '226', trunk: '', currency: 'XOF', symbol: 'CFA ', regionLabel: 'Region',
    regions: ['Boucle du Mouhoun', 'Cascades', 'Centre (Ouagadougou)', 'Centre-Est', 'Centre-Nord', 'Centre-Ouest', 'Centre-Sud', 'Est', 'Hauts-Bassins', 'Nord', 'Plateau-Central', 'Sahel', 'Sud-Ouest'],
  },
  {
    code: 'BI', name: 'Burundi', flag: '🇧🇮', dial: '257', trunk: '', currency: 'BIF', symbol: 'FBu ', regionLabel: 'Province',
    regions: ['Bubanza', 'Bujumbura Mairie', 'Bujumbura Rural', 'Bururi', 'Cankuzo', 'Cibitoke', 'Gitega', 'Karuzi', 'Kayanza', 'Kirundo', 'Makamba', 'Muramvya', 'Muyinga', 'Mwaro', 'Ngozi', 'Rumonge', 'Rutana', 'Ruyigi'],
  },
  {
    code: 'CV', name: 'Cabo Verde', flag: '🇨🇻', dial: '238', trunk: '', currency: 'CVE', symbol: 'Esc ', regionLabel: 'Island',
    regions: ['Santiago (Praia)', 'São Vicente (Mindelo)', 'Santo Antão', 'Sal', 'Boa Vista', 'Fogo', 'Maio', 'São Nicolau', 'Brava'],
  },
  {
    code: 'CM', name: 'Cameroon', flag: '🇨🇲', dial: '237', trunk: '', currency: 'XAF', symbol: 'FCFA ', regionLabel: 'Region',
    regions: ['Adamawa', 'Centre (Yaoundé)', 'East', 'Far North', 'Littoral (Douala)', 'North', 'North-West', 'South', 'South-West', 'West'],
  },
  {
    code: 'CF', name: 'Central African Republic', flag: '🇨🇫', dial: '236', trunk: '', currency: 'XAF', symbol: 'FCFA ', regionLabel: 'Prefecture',
    regions: ['Bangui', 'Bamingui-Bangoran', 'Basse-Kotto', 'Haute-Kotto', 'Haut-Mbomou', 'Kémo', 'Lobaye', 'Lim-Pendé', 'Mambéré', 'Mambéré-Kadéï', 'Mbomou', 'Nana-Grébizi', 'Nana-Mambéré', 'Ombella-MPoko', 'Ouaka', 'Ouham', 'Ouham-Fafa', 'Ouham-Pendé', 'Sangha-Mbaéré', 'Vakaga'],
  },
  {
    code: 'TD', name: 'Chad', flag: '🇹🇩', dial: '235', trunk: '', currency: 'XAF', symbol: 'FCFA ', regionLabel: 'Province',
    regions: ["N'Djamena", 'Batha', 'Borkou', 'Chari-Baguirmi', 'Ennedi-Est', 'Ennedi-Ouest', 'Guéra', 'Hadjer-Lamis', 'Kanem', 'Lac', 'Logone Occidental', 'Logone Oriental', 'Mandoul', 'Mayo-Kebbi Est', 'Mayo-Kebbi Ouest', 'Moyen-Chari', 'Ouaddaï', 'Salamat', 'Sila', 'Tandjilé', 'Tibesti', 'Wadi Fira', 'Barh El Gazel'],
  },
  {
    code: 'KM', name: 'Comoros', flag: '🇰🇲', dial: '269', trunk: '', currency: 'KMF', symbol: 'CF ', regionLabel: 'Island',
    regions: ['Grande Comore (Moroni)', 'Anjouan', 'Mohéli'],
  },
  {
    code: 'CG', name: 'Congo (Brazzaville)', flag: '🇨🇬', dial: '242', trunk: '', currency: 'XAF', symbol: 'FCFA ', regionLabel: 'Department',
    regions: ['Brazzaville', 'Pointe-Noire', 'Bouenza', 'Cuvette', 'Cuvette-Ouest', 'Kouilou', 'Lékoumou', 'Likouala', 'Niari', 'Plateaux', 'Pool', 'Sangha'],
  },
  {
    code: 'CD', name: 'Congo (DRC)', flag: '🇨🇩', dial: '243', trunk: '0', currency: 'CDF', symbol: 'FC ', regionLabel: 'Province',
    regions: ['Kinshasa', 'Bas-Uélé', 'Équateur', 'Haut-Katanga', 'Haut-Lomami', 'Haut-Uélé', 'Ituri', 'Kasaï', 'Kasaï-Central', 'Kasaï-Oriental', 'Kongo-Central', 'Kwango', 'Kwilu', 'Lomami', 'Lualaba', 'Mai-Ndombe', 'Maniema', 'Mongala', 'Nord-Kivu', 'Nord-Ubangi', 'Sankuru', 'Sud-Kivu', 'Sud-Ubangi', 'Tanganyika', 'Tshopo', 'Tshuapa'],
  },
  {
    code: 'CI', name: "Côte d'Ivoire", flag: '🇨🇮', dial: '225', trunk: '', currency: 'XOF', symbol: 'CFA ', regionLabel: 'District',
    regions: ['Abidjan', 'Yamoussoukro', 'Bas-Sassandra', 'Comoé', 'Denguélé', 'Gôh-Djiboua', 'Lacs', 'Lagunes', 'Montagnes', 'Sassandra-Marahoué', 'Savanes', 'Vallée du Bandama', 'Woroba', 'Zanzan'],
  },
  {
    code: 'DJ', name: 'Djibouti', flag: '🇩🇯', dial: '253', trunk: '', currency: 'DJF', symbol: 'Fdj ', regionLabel: 'Region',
    regions: ['Djibouti City', 'Ali Sabieh', 'Arta', 'Dikhil', 'Obock', 'Tadjourah'],
  },
  {
    code: 'EG', name: 'Egypt', flag: '🇪🇬', dial: '20', trunk: '0', currency: 'EGP', symbol: 'E£', regionLabel: 'Governorate',
    regions: ['Cairo', 'Giza', 'Alexandria', 'Qalyubia', 'Sharqia', 'Dakahlia', 'Gharbia', 'Monufia', 'Beheira', 'Kafr El Sheikh', 'Damietta', 'Port Said', 'Ismailia', 'Suez', 'Faiyum', 'Beni Suef', 'Minya', 'Asyut', 'Sohag', 'Qena', 'Luxor', 'Aswan', 'Red Sea', 'New Valley', 'Matrouh', 'North Sinai', 'South Sinai'],
  },
  {
    code: 'GQ', name: 'Equatorial Guinea', flag: '🇬🇶', dial: '240', trunk: '', currency: 'XAF', symbol: 'FCFA ', regionLabel: 'Province',
    regions: ['Bioko Norte (Malabo)', 'Bioko Sur', 'Annobón', 'Centro Sur', 'Djibloho', 'Kié-Ntem', 'Litoral (Bata)', 'Wele-Nzas'],
  },
  {
    code: 'ER', name: 'Eritrea', flag: '🇪🇷', dial: '291', trunk: '0', currency: 'ERN', symbol: 'Nfk ', regionLabel: 'Region',
    regions: ['Maekel (Asmara)', 'Anseba', 'Debub', 'Gash-Barka', 'Northern Red Sea', 'Southern Red Sea'],
  },
  {
    code: 'SZ', name: 'Eswatini', flag: '🇸🇿', dial: '268', trunk: '', currency: 'SZL', symbol: 'E', regionLabel: 'Region',
    regions: ['Hhohho (Mbabane)', 'Lubombo', 'Manzini', 'Shiselweni'],
  },
  {
    code: 'ET', name: 'Ethiopia', flag: '🇪🇹', dial: '251', trunk: '0', currency: 'ETB', symbol: 'Br ', regionLabel: 'Region',
    regions: ['Addis Ababa', 'Dire Dawa', 'Afar', 'Amhara', 'Benishangul-Gumuz', 'Central Ethiopia', 'Gambela', 'Harari', 'Oromia', 'Sidama', 'Somali', 'South Ethiopia', 'South West Ethiopia', 'Tigray'],
  },
  {
    code: 'GA', name: 'Gabon', flag: '🇬🇦', dial: '241', trunk: '', currency: 'XAF', symbol: 'FCFA ', regionLabel: 'Province',
    regions: ['Estuaire (Libreville)', 'Haut-Ogooué', 'Moyen-Ogooué', 'Ngounié', 'Nyanga', 'Ogooué-Ivindo', 'Ogooué-Lolo', 'Ogooué-Maritime (Port-Gentil)', 'Woleu-Ntem'],
  },
  {
    code: 'GM', name: 'Gambia', flag: '🇬🇲', dial: '220', trunk: '', currency: 'GMD', symbol: 'D', regionLabel: 'Region',
    regions: ['Banjul', 'Kanifing', 'West Coast', 'Lower River', 'Central River', 'North Bank', 'Upper River'],
  },
  {
    code: 'GH', name: 'Ghana', flag: '🇬🇭', dial: '233', trunk: '0', currency: 'GHS', symbol: 'GH₵', regionLabel: 'Region',
    regions: ['Greater Accra', 'Ashanti', 'Ahafo', 'Bono', 'Bono East', 'Central', 'Eastern', 'North East', 'Northern', 'Oti', 'Savannah', 'Upper East', 'Upper West', 'Volta', 'Western', 'Western North'],
  },
  {
    code: 'GN', name: 'Guinea', flag: '🇬🇳', dial: '224', trunk: '', currency: 'GNF', symbol: 'FG ', regionLabel: 'Region',
    regions: ['Conakry', 'Boké', 'Faranah', 'Kankan', 'Kindia', 'Labé', 'Mamou', 'Nzérékoré'],
  },
  {
    code: 'GW', name: 'Guinea-Bissau', flag: '🇬🇼', dial: '245', trunk: '', currency: 'XOF', symbol: 'CFA ', regionLabel: 'Region',
    regions: ['Bissau', 'Bafatá', 'Biombo', 'Bolama-Bijagós', 'Cacheu', 'Gabú', 'Oio', 'Quinara', 'Tombali'],
  },
  {
    code: 'KE', name: 'Kenya', flag: '🇰🇪', dial: '254', trunk: '0', currency: 'KES', symbol: 'KSh ', regionLabel: 'County',
    regions: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Kiambu', 'Machakos', 'Kajiado', 'Uasin Gishu', 'Baringo', 'Bomet', 'Bungoma', 'Busia', 'Elgeyo-Marakwet', 'Embu', 'Garissa', 'Homa Bay', 'Isiolo', 'Kakamega', 'Kericho', 'Kilifi', 'Kirinyaga', 'Kisii', 'Kitui', 'Kwale', 'Laikipia', 'Lamu', 'Makueni', 'Mandera', 'Marsabit', 'Meru', 'Migori', "Murang'a", 'Nandi', 'Narok', 'Nyamira', 'Nyandarua', 'Nyeri', 'Samburu', 'Siaya', 'Taita-Taveta', 'Tana River', 'Tharaka-Nithi', 'Trans-Nzoia', 'Turkana', 'Vihiga', 'Wajir', 'West Pokot'],
  },
  {
    code: 'LS', name: 'Lesotho', flag: '🇱🇸', dial: '266', trunk: '', currency: 'LSL', symbol: 'M', regionLabel: 'District',
    regions: ['Maseru', 'Berea', 'Butha-Buthe', 'Leribe', 'Mafeteng', "Mohale's Hoek", 'Mokhotlong', "Qacha's Nek", 'Quthing', 'Thaba-Tseka'],
  },
  {
    code: 'LR', name: 'Liberia', flag: '🇱🇷', dial: '231', trunk: '0', currency: 'LRD', symbol: 'L$', regionLabel: 'County',
    regions: ['Montserrado (Monrovia)', 'Bomi', 'Bong', 'Gbarpolu', 'Grand Bassa', 'Grand Cape Mount', 'Grand Gedeh', 'Grand Kru', 'Lofa', 'Margibi', 'Maryland', 'Nimba', 'River Cess', 'River Gee', 'Sinoe'],
  },
  {
    code: 'LY', name: 'Libya', flag: '🇱🇾', dial: '218', trunk: '0', currency: 'LYD', symbol: 'LD ', regionLabel: 'District',
    regions: ['Tripoli', 'Benghazi', 'Misrata', 'Al Jabal al Akhdar', 'Al Jafara', 'Al Marj', 'Al Murqub', 'Al Wahat', 'An Nuqat al Khams', 'Az Zawiya', 'Butnan', 'Derna', 'Ghat', 'Jabal al Gharbi', 'Jufra', 'Kufra', 'Murzuq', 'Nalut', 'Sabha', 'Sirte', 'Wadi al Hayaa', 'Wadi al Shatii'],
  },
  {
    code: 'MG', name: 'Madagascar', flag: '🇲🇬', dial: '261', trunk: '0', currency: 'MGA', symbol: 'Ar ', regionLabel: 'Region',
    regions: ['Analamanga (Antananarivo)', 'Alaotra-Mangoro', 'Amoron\'i Mania', 'Analanjirofo', 'Androy', 'Anosy', 'Atsimo-Andrefana', 'Atsimo-Atsinanana', 'Atsinanana', 'Betsiboka', 'Boeny', 'Bongolava', 'Diana', 'Fitovinany', 'Haute Matsiatra', 'Ihorombe', 'Itasy', 'Melaky', 'Menabe', 'Sava', 'Sofia', 'Vakinankaratra', 'Vatovavy'],
  },
  {
    code: 'MW', name: 'Malawi', flag: '🇲🇼', dial: '265', trunk: '0', currency: 'MWK', symbol: 'MK ', regionLabel: 'Region',
    regions: ['Lilongwe', 'Blantyre', 'Mzuzu', 'Zomba', 'Central Region', 'Northern Region', 'Southern Region'],
  },
  {
    code: 'ML', name: 'Mali', flag: '🇲🇱', dial: '223', trunk: '', currency: 'XOF', symbol: 'CFA ', regionLabel: 'Region',
    regions: ['Bamako', 'Gao', 'Kayes', 'Kidal', 'Koulikoro', 'Mopti', 'Ségou', 'Sikasso', 'Tombouctou', 'Ménaka', 'Taoudénit'],
  },
  {
    code: 'MR', name: 'Mauritania', flag: '🇲🇷', dial: '222', trunk: '', currency: 'MRU', symbol: 'UM ', regionLabel: 'Region',
    regions: ['Nouakchott', 'Nouadhibou (Dakhlet Nouadhibou)', 'Adrar', 'Assaba', 'Brakna', 'Gorgol', 'Guidimaka', 'Hodh Ech Chargui', 'Hodh El Gharbi', 'Inchiri', 'Tagant', 'Tiris Zemmour', 'Trarza'],
  },
  {
    code: 'MU', name: 'Mauritius', flag: '🇲🇺', dial: '230', trunk: '', currency: 'MUR', symbol: 'Rs ', regionLabel: 'District',
    regions: ['Port Louis', 'Black River', 'Flacq', 'Grand Port', 'Moka', 'Pamplemousses', 'Plaines Wilhems', 'Rivière du Rempart', 'Savanne', 'Rodrigues'],
  },
  {
    code: 'MA', name: 'Morocco', flag: '🇲🇦', dial: '212', trunk: '0', currency: 'MAD', symbol: 'DH ', regionLabel: 'Region',
    regions: ['Casablanca-Settat', 'Rabat-Salé-Kénitra', 'Marrakesh-Safi', 'Fès-Meknès', 'Tanger-Tetouan-Al Hoceima', 'Souss-Massa', 'Oriental', 'Béni Mellal-Khénifra', 'Drâa-Tafilalet', 'Guelmim-Oued Noun', 'Laâyoune-Sakia El Hamra', 'Dakhla-Oued Ed-Dahab'],
  },
  {
    code: 'MZ', name: 'Mozambique', flag: '🇲🇿', dial: '258', trunk: '', currency: 'MZN', symbol: 'MT ', regionLabel: 'Province',
    regions: ['Maputo City', 'Maputo Province', 'Cabo Delgado', 'Gaza', 'Inhambane', 'Manica', 'Nampula', 'Niassa', 'Sofala', 'Tete', 'Zambezia'],
  },
  {
    code: 'NA', name: 'Namibia', flag: '🇳🇦', dial: '264', trunk: '0', currency: 'NAD', symbol: 'N$', regionLabel: 'Region',
    regions: ['Khomas (Windhoek)', 'Erongo', 'Hardap', 'ǁKaras', 'Kavango East', 'Kavango West', 'Kunene', 'Ohangwena', 'Omaheke', 'Omusati', 'Oshana', 'Oshikoto', 'Otjozondjupa', 'Zambezi'],
  },
  {
    code: 'NE', name: 'Niger', flag: '🇳🇪', dial: '227', trunk: '', currency: 'XOF', symbol: 'CFA ', regionLabel: 'Region',
    regions: ['Niamey', 'Agadez', 'Diffa', 'Dosso', 'Maradi', 'Tahoua', 'Tillabéri', 'Zinder'],
  },
  {
    code: 'NG', name: 'Nigeria', flag: '🇳🇬', dial: '234', trunk: '0', currency: 'NGN', symbol: '₦', regionLabel: 'State',
    regions: ['Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT Abuja', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'],
  },
  {
    code: 'RW', name: 'Rwanda', flag: '🇷🇼', dial: '250', trunk: '0', currency: 'RWF', symbol: 'FRw ', regionLabel: 'Province',
    regions: ['Kigali', 'Eastern', 'Northern', 'Southern', 'Western'],
  },
  {
    code: 'ST', name: 'São Tomé and Príncipe', flag: '🇸🇹', dial: '239', trunk: '', currency: 'STN', symbol: 'Db ', regionLabel: 'District',
    regions: ['Água Grande (São Tomé)', 'Cantagalo', 'Caué', 'Lembá', 'Lobata', 'Mé-Zóchi', 'Príncipe'],
  },
  {
    code: 'SN', name: 'Senegal', flag: '🇸🇳', dial: '221', trunk: '', currency: 'XOF', symbol: 'CFA ', regionLabel: 'Region',
    regions: ['Dakar', 'Diourbel', 'Fatick', 'Kaffrine', 'Kaolack', 'Kédougou', 'Kolda', 'Louga', 'Matam', 'Saint-Louis', 'Sédhiou', 'Tambacounda', 'Thiès', 'Ziguinchor'],
  },
  {
    code: 'SC', name: 'Seychelles', flag: '🇸🇨', dial: '248', trunk: '', currency: 'SCR', symbol: 'SR ', regionLabel: 'Island',
    regions: ['Mahé (Victoria)', 'Praslin', 'La Digue', 'Outer Islands'],
  },
  {
    code: 'SL', name: 'Sierra Leone', flag: '🇸🇱', dial: '232', trunk: '0', currency: 'SLE', symbol: 'Le ', regionLabel: 'Province',
    regions: ['Western Area (Freetown)', 'Eastern', 'Northern', 'North West', 'Southern'],
  },
  {
    code: 'SO', name: 'Somalia', flag: '🇸🇴', dial: '252', trunk: '0', currency: 'SOS', symbol: 'Sh.So. ', regionLabel: 'Region',
    regions: ['Banadir (Mogadishu)', 'Awdal', 'Bakool', 'Bari', 'Bay', 'Galguduud', 'Gedo', 'Hiran', 'Lower Juba', 'Lower Shabelle', 'Middle Juba', 'Middle Shabelle', 'Mudug', 'Nugal', 'Sanaag', 'Sool', 'Togdheer', 'Woqooyi Galbeed (Hargeisa)'],
  },
  {
    code: 'ZA', name: 'South Africa', flag: '🇿🇦', dial: '27', trunk: '0', currency: 'ZAR', symbol: 'R', regionLabel: 'Province',
    regions: ['Gauteng', 'Western Cape', 'KwaZulu-Natal', 'Eastern Cape', 'Free State', 'Limpopo', 'Mpumalanga', 'North West', 'Northern Cape'],
  },
  {
    code: 'SS', name: 'South Sudan', flag: '🇸🇸', dial: '211', trunk: '0', currency: 'SSP', symbol: 'SSP ', regionLabel: 'State',
    regions: ['Central Equatoria (Juba)', 'Eastern Equatoria', 'Jonglei', 'Lakes', 'Northern Bahr el Ghazal', 'Unity', 'Upper Nile', 'Warrap', 'Western Bahr el Ghazal', 'Western Equatoria'],
  },
  {
    code: 'SD', name: 'Sudan', flag: '🇸🇩', dial: '249', trunk: '0', currency: 'SDG', symbol: 'SDG ', regionLabel: 'State',
    regions: ['Khartoum', 'Al Jazirah', 'Blue Nile', 'Central Darfur', 'East Darfur', 'Gedaref', 'Kassala', 'North Darfur', 'North Kordofan', 'Northern', 'Red Sea', 'River Nile', 'Sennar', 'South Darfur', 'South Kordofan', 'West Darfur', 'West Kordofan', 'White Nile'],
  },
  {
    code: 'TZ', name: 'Tanzania', flag: '🇹🇿', dial: '255', trunk: '0', currency: 'TZS', symbol: 'TSh ', regionLabel: 'Region',
    regions: ['Dar es Salaam', 'Arusha', 'Dodoma', 'Geita', 'Iringa', 'Kagera', 'Katavi', 'Kigoma', 'Kilimanjaro', 'Lindi', 'Manyara', 'Mara', 'Mbeya', 'Morogoro', 'Mtwara', 'Mwanza', 'Njombe', 'Pemba North', 'Pemba South', 'Pwani', 'Rukwa', 'Ruvuma', 'Shinyanga', 'Simiyu', 'Singida', 'Songwe', 'Tabora', 'Tanga', 'Zanzibar North', 'Zanzibar South', 'Zanzibar Urban/West'],
  },
  {
    code: 'TG', name: 'Togo', flag: '🇹🇬', dial: '228', trunk: '', currency: 'XOF', symbol: 'CFA ', regionLabel: 'Region',
    regions: ['Maritime (Lomé)', 'Plateaux', 'Centrale', 'Kara', 'Savanes'],
  },
  {
    code: 'TN', name: 'Tunisia', flag: '🇹🇳', dial: '216', trunk: '', currency: 'TND', symbol: 'DT ', regionLabel: 'Governorate',
    regions: ['Tunis', 'Ariana', 'Ben Arous', 'Manouba', 'Nabeul', 'Zaghouan', 'Bizerte', 'Béja', 'Jendouba', 'Kef', 'Siliana', 'Sousse', 'Monastir', 'Mahdia', 'Sfax', 'Kairouan', 'Kasserine', 'Sidi Bouzid', 'Gabès', 'Medenine', 'Tataouine', 'Gafsa', 'Tozeur', 'Kebili'],
  },
  {
    code: 'UG', name: 'Uganda', flag: '🇺🇬', dial: '256', trunk: '0', currency: 'UGX', symbol: 'USh ', regionLabel: 'Region',
    regions: ['Kampala', 'Central', 'Eastern', 'Northern', 'Western'],
  },
  {
    code: 'ZM', name: 'Zambia', flag: '🇿🇲', dial: '260', trunk: '0', currency: 'ZMW', symbol: 'K', regionLabel: 'Province',
    regions: ['Lusaka', 'Copperbelt', 'Central', 'Eastern', 'Luapula', 'Muchinga', 'Northern', 'North-Western', 'Southern', 'Western'],
  },
  {
    // Most Zimbabwean sellers price in US dollars, so that is the default here.
    code: 'ZW', name: 'Zimbabwe', flag: '🇿🇼', dial: '263', trunk: '0', currency: 'USD', symbol: 'US$', regionLabel: 'Province',
    regions: ['Harare', 'Bulawayo', 'Manicaland', 'Mashonaland Central', 'Mashonaland East', 'Mashonaland West', 'Masvingo', 'Matabeleland North', 'Matabeleland South', 'Midlands'],
  },
];

export const DEFAULT_COUNTRY_CODE = 'NG';
export const ALL_COUNTRIES = 'ALL';

const BY_CODE = new Map(COUNTRIES.map((c) => [c.code, c]));

export function getCountry(code?: string | null): Country | undefined {
  if (!code) return undefined;
  return BY_CODE.get(code.toUpperCase());
}

/** The country, falling back to Nigeria for older listings saved before multi-country support. */
export function countryOrDefault(code?: string | null): Country {
  return getCountry(code) ?? BY_CODE.get(DEFAULT_COUNTRY_CODE)!;
}

export function regionsFor(code?: string | null): string[] {
  return getCountry(code)?.regions ?? [];
}

const CURRENCY_SYMBOLS = new Map<string, string>();
for (const c of COUNTRIES) CURRENCY_SYMBOLS.set(c.currency, c.symbol);

/**
 * Format a price in the listing's own currency. `currency` may be an ISO code
 * (NGN, KES), a symbol saved by older listings (₦), or empty, in which case
 * the listing's country decides.
 */
export function formatPrice(amount: number | string | null | undefined, currency?: string | null, countryCode?: string | null): string {
  const n = Number(amount ?? 0);
  const value = Number.isFinite(n) ? n.toLocaleString() : '0';
  const cur = (currency ?? '').trim();
  let symbol: string;
  if (cur && CURRENCY_SYMBOLS.has(cur.toUpperCase())) symbol = CURRENCY_SYMBOLS.get(cur.toUpperCase())!;
  else if (cur) symbol = cur;
  else symbol = countryOrDefault(countryCode).symbol;
  return `${symbol}${value}`;
}

/** Just the currency symbol for a country, for form labels such as "Price (₦)". */
export function currencySymbol(countryCode?: string | null): string {
  return countryOrDefault(countryCode).symbol.trim();
}

/** "Lagos, Nigeria" style label for a listing. */
export function placeLabel(region?: string | null, countryCode?: string | null): string {
  const country = countryOrDefault(countryCode);
  return region ? `${region}, ${country.name}` : country.name;
}

// Guess the buyer's country from the browser's time zone, then its language.
const TIMEZONE_TO_COUNTRY: Record<string, string> = {
  'Africa/Algiers': 'DZ', 'Africa/Luanda': 'AO', 'Africa/Porto-Novo': 'BJ', 'Africa/Gaborone': 'BW',
  'Africa/Ouagadougou': 'BF', 'Africa/Bujumbura': 'BI', 'Atlantic/Cape_Verde': 'CV', 'Africa/Douala': 'CM',
  'Africa/Bangui': 'CF', 'Africa/Ndjamena': 'TD', 'Indian/Comoro': 'KM', 'Africa/Brazzaville': 'CG',
  'Africa/Kinshasa': 'CD', 'Africa/Lubumbashi': 'CD', 'Africa/Abidjan': 'CI', 'Africa/Djibouti': 'DJ',
  'Africa/Cairo': 'EG', 'Africa/Malabo': 'GQ', 'Africa/Asmara': 'ER', 'Africa/Mbabane': 'SZ',
  'Africa/Addis_Ababa': 'ET', 'Africa/Libreville': 'GA', 'Africa/Banjul': 'GM', 'Africa/Accra': 'GH',
  'Africa/Conakry': 'GN', 'Africa/Bissau': 'GW', 'Africa/Nairobi': 'KE', 'Africa/Maseru': 'LS',
  'Africa/Monrovia': 'LR', 'Africa/Tripoli': 'LY', 'Indian/Antananarivo': 'MG', 'Africa/Blantyre': 'MW',
  'Africa/Bamako': 'ML', 'Africa/Nouakchott': 'MR', 'Indian/Mauritius': 'MU', 'Africa/Casablanca': 'MA',
  'Africa/Maputo': 'MZ', 'Africa/Windhoek': 'NA', 'Africa/Niamey': 'NE', 'Africa/Lagos': 'NG',
  'Africa/Kigali': 'RW', 'Africa/Sao_Tome': 'ST', 'Africa/Dakar': 'SN', 'Indian/Mahe': 'SC',
  'Africa/Freetown': 'SL', 'Africa/Mogadishu': 'SO', 'Africa/Johannesburg': 'ZA', 'Africa/Juba': 'SS',
  'Africa/Khartoum': 'SD', 'Africa/Dar_es_Salaam': 'TZ', 'Africa/Lome': 'TG', 'Africa/Tunis': 'TN',
  'Africa/Kampala': 'UG', 'Africa/Lusaka': 'ZM', 'Africa/Harare': 'ZW',
};

export function detectCountryCode(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TIMEZONE_TO_COUNTRY[tz]) return TIMEZONE_TO_COUNTRY[tz];
  } catch {
    // ignore
  }
  for (const lang of navigator.languages ?? [navigator.language]) {
    const region = lang?.split('-')[1];
    if (region && getCountry(region)) return region.toUpperCase();
  }
  return undefined;
}

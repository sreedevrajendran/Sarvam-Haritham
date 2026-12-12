-- Enable Karthikappally Taluk & all 18 of its local bodies (Alappuzha District) as LIVE
UPDATE public.taluks
SET is_live = TRUE
WHERE slug = 'karthikappally';

WITH t AS (
  SELECT t.id AS taluk_id, t.district_id
  FROM public.taluks t
  WHERE t.slug = 'karthikappally'
)
INSERT INTO public.local_bodies (taluk_id, district_id, name, name_ml, type, slug, is_live, centroid_lat, centroid_lng)
SELECT t.taluk_id, t.district_id, v.name, v.name_ml, v.type, v.slug, TRUE, v.lat, v.lng
FROM t
CROSS JOIN (VALUES
  ('Haripad Municipality', 'ഹരിപ്പാട് നഗരസഭ', 'municipality', 'haripad-municipality', 9.2804, 76.4622),
  ('Kayamkulam Municipality', 'കായംകുളം നഗരസഭ', 'municipality', 'kayamkulam-municipality', 9.1748, 76.5015),
  ('Arattupuzha Grama Panchayat', 'ആറാട്ടുപുഴ ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'arattupuzha-gp', 9.1892, 76.4021),
  ('Cheppad Grama Panchayat', 'ചേപ്പാട് ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'cheppad-gp', 9.2392, 76.4671),
  ('Cheruthana Grama Panchayat', 'ചെറുതന ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'cheruthana-gp', 9.3095, 76.4678),
  ('Chingoli Grama Panchayat', 'ചിങ്ങോലി ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'chingoli-gp', 9.2225, 76.4539),
  ('Devikulangara Grama Panchayat', 'ദേവികുളങ്ങര ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'devikulangara-gp', 9.1462, 76.4841),
  ('Kandalloor Grama Panchayat', 'കണ്ടല്ലൂർ ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'kandalloor-gp', 9.1931, 76.4492),
  ('Karthikappally Grama Panchayat', 'കാർത്തികപ്പള്ളി ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'karthikappally-gp', 9.2571, 76.4525),
  ('Karuvatta Grama Panchayat', 'കരുവാറ്റ ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'karuvatta-gp', 9.3075, 76.4375),
  ('Keerikkad Grama Panchayat', 'കീരിക്കാട് ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'keerikkad-gp', 9.2055, 76.4658),
  ('Krishnapuram Grama Panchayat', 'കൃഷ്ണപുരം ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'krishnapuram-gp', 9.1422, 76.5192),
  ('Kumarapuram Grama Panchayat', 'കുമാരപുരം ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'kumarapuram-gp', 9.2614, 76.4322),
  ('Muthukulam Grama Panchayat', 'മുതുകുളം ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'muthukulam-gp', 9.2188, 76.4347),
  ('Pallipad Grama Panchayat', 'പള്ളിപ്പാട് ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'pallipad-gp', 9.2932, 76.4892),
  ('Pathiyoor Grama Panchayat', 'പത്തിയൂർ ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'pathiyoor-gp', 9.2041, 76.4945),
  ('Thrikkunnapuzha Grama Panchayat', 'തൃക്കുന്നപ്പുഴ ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'thrikkunnapuzha-gp', 9.2535, 76.4045),
  ('Veeyapuram Grama Panchayat', 'വീയപുരം ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'veeyapuram-gp', 9.3214, 76.4912)
) AS v(name, name_ml, type, slug, lat, lng)
ON CONFLICT (slug) DO UPDATE SET is_live = TRUE;

-- ============================================================================
-- Seed Data: Kerala Districts, Taluks, Chengannur Taluk Local Bodies & Demo Data
-- ============================================================================

INSERT INTO public.districts (name, name_ml, slug, is_live, early_access_requests) VALUES
  ('Thiruvananthapuram', 'തിരുവനന്തപുരം', 'thiruvananthapuram', FALSE, 42),
  ('Kollam', 'കൊല്ലം', 'kollam', FALSE, 19),
  ('Pathanamthitta', 'പത്തനംതിട്ട', 'pathanamthitta', FALSE, 31),
  ('Alappuzha', 'ആലപ്പുഴ', 'alappuzha', TRUE, 128),
  ('Kottayam', 'കോട്ടയം', 'kottayam', FALSE, 27),
  ('Idukki', 'ഇടുക്കി', 'idukki', FALSE, 14),
  ('Ernakulam', 'എറണാകുളം', 'ernakulam', FALSE, 85),
  ('Thrissur', 'തൃശ്ശൂർ', 'thrissur', FALSE, 39),
  ('Palakkad', 'പാലക്കാട്', 'palakkad', FALSE, 22),
  ('Malappuram', 'മലപ്പുറം', 'malappuram', FALSE, 34),
  ('Kozhikode', 'കോഴിക്കോട്', 'kozhikode', FALSE, 51),
  ('Wayanad', 'വയനാട്', 'wayanad', FALSE, 16),
  ('Kannur', 'കണ്ണൂർ', 'kannur', FALSE, 29),
  ('Kasaragod', 'കാസർഗോഡ്', 'kasaragod', FALSE, 11)
ON CONFLICT (slug) DO NOTHING;

-- Taluks per district
WITH d AS (SELECT id, slug FROM public.districts)
INSERT INTO public.taluks (district_id, name, name_ml, slug, is_live, early_access_requests)
SELECT d.id, v.name, v.name_ml, v.slug, v.is_live, v.req
FROM d
JOIN (VALUES
  ('thiruvananthapuram', 'Thiruvananthapuram', 'തിരുവനന്തപുരം', 'thiruvananthapuram-taluk', FALSE, 18),
  ('thiruvananthapuram', 'Chirayinkeezhu', 'ചിറയിൻകീഴ്', 'chirayinkeezhu', FALSE, 6),
  ('thiruvananthapuram', 'Neyyattinkara', 'നെയ്യാറ്റിൻകര', 'neyyattinkara', FALSE, 9),
  ('thiruvananthapuram', 'Nedumangad', 'നെടുമങ്ങാട്', 'nedumangad', FALSE, 5),
  ('thiruvananthapuram', 'Varkala', 'വർക്കല', 'varkala', FALSE, 7),
  ('thiruvananthapuram', 'Kattakada', 'കാട്ടാക്കട', 'kattakada', FALSE, 4),
  ('kollam', 'Kollam', 'കൊല്ലം', 'kollam-taluk', FALSE, 10),
  ('kollam', 'Karunagappally', 'കരുനാഗപ്പള്ളി', 'karunagappally', FALSE, 4),
  ('kollam', 'Kunnathur', 'കുന്നത്തൂർ', 'kunnathur', FALSE, 2),
  ('kollam', 'Kottarakkara', 'കൊട്ടാരക്കര', 'kottarakkara', FALSE, 3),
  ('kollam', 'Pathanapuram', 'പത്തനാപുരം', 'pathanapuram', FALSE, 2),
  ('kollam', 'Punalur', 'പുനലൂർ', 'punalur', FALSE, 3),
  ('pathanamthitta', 'Adoor', 'അടൂർ', 'adoor', FALSE, 8),
  ('pathanamthitta', 'Kozhencherry', 'കോഴഞ്ചേരി', 'kozhencherry', FALSE, 6),
  ('pathanamthitta', 'Mallappally', 'മല്ലപ്പള്ളി', 'mallappally', FALSE, 4),
  ('pathanamthitta', 'Ranni', 'റാന്നി', 'ranni', FALSE, 5),
  ('pathanamthitta', 'Thiruvalla', 'തിരുവല്ല', 'thiruvalla', FALSE, 14),
  ('pathanamthitta', 'Konni', 'കോന്നി', 'konni', FALSE, 3),
  ('alappuzha', 'Chengannur', 'ചെങ്ങന്നൂർ', 'chengannur', TRUE, 128),
  ('alappuzha', 'Ambalappuzha', 'അമ്പലപ്പുഴ', 'ambalappuzha', FALSE, 15),
  ('alappuzha', 'Cherthala', 'ചേർത്തല', 'cherthala', FALSE, 12),
  ('alappuzha', 'Karthikappally', 'കാർത്തികപ്പള്ളി', 'karthikappally', FALSE, 11),
  ('alappuzha', 'Kuttanad', 'കുട്ടനാട്', 'kuttanad', FALSE, 9),
  ('alappuzha', 'Mavelikkara', 'മാവേലിക്കര', 'mavelikkara', FALSE, 21),
  ('kottayam', 'Kottayam', 'കോട്ടയം', 'kottayam-taluk', FALSE, 12),
  ('kottayam', 'Changanassery', 'ചങ്ങനാശ്ശേരി', 'changanassery', FALSE, 8),
  ('kottayam', 'Kanjirappally', 'കാഞ്ഞിരപ്പള്ളി', 'kanjirappally', FALSE, 4),
  ('kottayam', 'Meenachil', 'മീനച്ചിൽ', 'meenachil', FALSE, 5),
  ('kottayam', 'Vaikom', 'വൈക്കം', 'vaikom', FALSE, 6),
  ('idukki', 'Devikulam', 'ദേവികുളം', 'devikulam', FALSE, 4),
  ('idukki', 'Peermade', 'പീരുമേട്', 'peermade', FALSE, 3),
  ('idukki', 'Thodupuzha', 'തൊടുപുഴ', 'thodupuzha', FALSE, 6),
  ('idukki', 'Udumbanchola', 'ഉടുമ്പൻചോല', 'udumbanchola', FALSE, 2),
  ('idukki', 'Idukki', 'ഇടുക്കി', 'idukki-taluk', FALSE, 3),
  ('ernakulam', 'Aluva', 'ആലുവ', 'aluva', FALSE, 19),
  ('ernakulam', 'Kanayannur', 'കണയന്നൂർ', 'kanayannur', FALSE, 28),
  ('ernakulam', 'Kochi', 'കൊച്ചി', 'kochi', FALSE, 34),
  ('ernakulam', 'Kothamangalam', 'കോതമംഗലം', 'kothamangalam', FALSE, 7),
  ('ernakulam', 'Kunnathunad', 'കുന്നത്തുനാട്', 'kunnathunad', FALSE, 9),
  ('ernakulam', 'Muvattupuzha', 'മൂവാറ്റുപുഴ', 'muvattupuzha', FALSE, 8),
  ('ernakulam', 'Paravur', 'പറവൂർ', 'paravur', FALSE, 6),
  ('thrissur', 'Thrissur', 'തൃശ്ശൂർ', 'thrissur-taluk', FALSE, 16),
  ('thrissur', 'Chalakudy', 'ചാലക്കുടി', 'chalakudy', FALSE, 5),
  ('thrissur', 'Chavakkad', 'ചാവക്കാട്', 'chavakkad', FALSE, 4),
  ('thrissur', 'Kodungallur', 'കൊടുങ്ങല്ലൂർ', 'kodungallur', FALSE, 5),
  ('thrissur', 'Kunnamkulam', 'കുന്നംകുളം', 'kunnamkulam', FALSE, 4),
  ('thrissur', 'Mukundapuram', 'മുകുന്ദപുരം', 'mukundapuram', FALSE, 3),
  ('thrissur', 'Thalapilly', 'തലപ്പിള്ളി', 'thalapilly', FALSE, 2),
  ('palakkad', 'Palakkad', 'പാലക്കാട്', 'palakkad-taluk', FALSE, 11),
  ('palakkad', 'Alathur', 'ആലത്തൂർ', 'alathur', FALSE, 3),
  ('palakkad', 'Chittur', 'ചിറ്റൂർ', 'chittur', FALSE, 3),
  ('palakkad', 'Mannarkkad', 'മണ്ണാർക്കാട്', 'mannarkkad', FALSE, 2),
  ('palakkad', 'Ottappalam', 'ഒറ്റപ്പാലം', 'ottappalam', FALSE, 4),
  ('palakkad', 'Pattambi', 'പട്ടാമ്പി', 'pattambi', FALSE, 3),
  ('palakkad', 'Attappadi', 'അട്ടപ്പാടി', 'attappadi', FALSE, 2),
  ('malappuram', 'Eranad', 'ഏറനാട്', 'eranad', FALSE, 8),
  ('malappuram', 'Kondotty', 'കൊണ്ടോട്ടി', 'kondotty', FALSE, 5),
  ('malappuram', 'Nilambur', 'നിലമ്പൂർ', 'nilambur', FALSE, 4),
  ('malappuram', 'Perinthalmanna', 'പെരിന്തൽമണ്ണ', 'perinthalmanna', FALSE, 6),
  ('malappuram', 'Ponnani', 'പൊന്നാനി', 'ponnani', FALSE, 4),
  ('malappuram', 'Tirur', 'തിരൂർ', 'tirur', FALSE, 5),
  ('malappuram', 'Tirurangadi', 'തിരൂരങ്ങാടി', 'tirurangadi', FALSE, 4),
  ('kozhikode', 'Kozhikode', 'കോഴിക്കോട്', 'kozhikode-taluk', FALSE, 24),
  ('kozhikode', 'Koyilandy', 'കൊയിലാണ്ടി', 'koyilandy', FALSE, 7),
  ('kozhikode', 'Thamarassery', 'താമരശ്ശേരി', 'thamarassery', FALSE, 6),
  ('kozhikode', 'Vatakara', 'വടകര', 'vatakara', FALSE, 9),
  ('wayanad', 'Mananthavady', 'മാനന്തവാടി', 'mananthavady', FALSE, 5),
  ('wayanad', 'Sulthan Bathery', 'സുൽത്താൻ ബത്തേരി', 'sulthan-bathery', FALSE, 6),
  ('wayanad', 'Vythiri', 'വൈത്തിരി', 'vythiri', FALSE, 5),
  ('kannur', 'Kannur', 'കണ്ണൂർ', 'kannur-taluk', FALSE, 12),
  ('kannur', 'Iritty', 'ഇരിട്ടി', 'iritty', FALSE, 4),
  ('kannur', 'Payyanur', 'പയ്യന്നൂർ', 'payyanur', FALSE, 5),
  ('kannur', 'Taliparamba', 'തളിപ്പറമ്പ്', 'taliparamba', FALSE, 4),
  ('kannur', 'Thalassery', 'തലശ്ശേരി', 'thalassery', FALSE, 6),
  ('kasaragod', 'Kasaragod', 'കാസർഗോഡ്', 'kasaragod-taluk', FALSE, 5),
  ('kasaragod', 'Hosdurg', 'ഹോസ്ദുർഗ്', 'hosdurg', FALSE, 3),
  ('kasaragod', 'Manjeshwaram', 'മഞ്ചേശ്വരം', 'manjeshwaram', FALSE, 2),
  ('kasaragod', 'Vellarikundu', 'വെള്ളരിക്കുണ്ട്', 'vellarikundu', FALSE, 1)
) AS v(d_slug, name, name_ml, slug, is_live, req) ON d.slug = v.d_slug
ON CONFLICT (slug) DO NOTHING;

-- Chengannur Taluk Local Bodies (12 Live Beta Local Bodies)
WITH t AS (
  SELECT t.id AS taluk_id, t.district_id
  FROM public.taluks t
  WHERE t.slug = 'chengannur'
)
INSERT INTO public.local_bodies (taluk_id, district_id, name, name_ml, type, slug, is_live, centroid_lat, centroid_lng)
SELECT t.taluk_id, t.district_id, v.name, v.name_ml, v.type, v.slug, TRUE, v.lat, v.lng
FROM t
CROSS JOIN (VALUES
  ('Chengannur Municipality', 'ചെങ്ങന്നൂർ നഗരസഭ', 'municipality', 'chengannur-municipality', 9.3186, 76.6152),
  ('Ala Grama Panchayat', 'ആല ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'ala-gp', 9.2981, 76.6285),
  ('Budhanoor Grama Panchayat', 'ബുധനൂർ ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'budhanoor-gp', 9.2894, 76.5783),
  ('Cheriyanad Grama Panchayat', 'ചെറിയനാട് ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'cheriyanad-gp', 9.2867, 76.6189),
  ('Ennakkad Grama Panchayat', 'എണ്ണയ്ക്കാട് ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'ennakkad-gp', 9.2775, 76.5642),
  ('Kurattissery Grama Panchayat', 'കുരട്ടിശ്ശേരി ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'kurattissery-gp', 9.3278, 76.5514),
  ('Mannar Grama Panchayat', 'മാന്നാർ ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'mannar-gp', 9.3172, 76.5356),
  ('Mulakuzha Grama Panchayat', 'മുളക്കുഴ ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'mulakuzha-gp', 9.2724, 76.6478),
  ('Pandanad Grama Panchayat', 'പാണ്ടനാട് ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'pandanad-gp', 9.3358, 76.5822),
  ('Puliyoor Grama Panchayat', 'പുലിയൂർ ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'puliyoor-gp', 9.2932, 76.5978),
  ('Thiruvanvandoor Grama Panchayat', 'തിരുവൻവണ്ടൂർ ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'thiruvanvandoor-gp', 9.3492, 76.5994),
  ('Venmony Grama Panchayat', 'വെണ്മണി ഗ്രാമപഞ്ചായത്ത്', 'grama_panchayat', 'venmony-gp', 9.2564, 76.6392)
) AS v(name, name_ml, type, slug, lat, lng)
ON CONFLICT (slug) DO NOTHING;

-- Sample Local Body Authorities for Chengannur Taluk
WITH lb AS (SELECT id, slug, name FROM public.local_bodies)
INSERT INTO public.local_body_authorities (local_body_id, authority_name, email)
SELECT lb.id, lb.name || ' Health & Sanitation Wing', 'sanitation+' || lb.slug || '@example.org'
FROM lb
ON CONFLICT (local_body_id, email) DO NOTHING;

-- Default Admin User (Create matching email in Supabase Auth Dashboard)
INSERT INTO public.admin_users (email, full_name, role)
VALUES ('admin@keralacivic.org', 'State Civic Admin', 'super_admin')
ON CONFLICT (email) DO NOTHING;

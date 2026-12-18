import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

from core.models import Disease, DiseaseGuidance, KnowledgeSource

source = KnowledgeSource.objects.get(
    title="ICAR-CCARI - Rice Disease Guide"
)

rice_guidance = [
    {
        "id": 1,
        "en": {
            "symptoms": "Long water-soaked streaks begin near leaf tips or edges. Affected areas turn yellow and later straw-coloured.",
            "causes": "Bacterial leaf blight is caused by Xanthomonas oryzae pv. oryzae. It spreads through infected plant material, rain and irrigation water.",
            "treatment_steps": "Use healthy seeds and remove infected plant debris. Avoid excessive nitrogen fertilizer. Consult a local agriculture officer for disease management.",
            "prevention_measures": "Grow resistant varieties where available. Maintain field sanitation and use healthy seeds."
        },
        "bn": {
            "symptoms": "পাতার আগা বা কিনারা থেকে পানিভেজা লম্বা দাগ দেখা যায়। আক্রান্ত অংশ হলুদ হয়ে পরে খড়ের মতো রং ধারণ করে।",
            "causes": "ব্যাকটেরিয়াল লিফ ব্লাইট Xanthomonas oryzae pv. oryzae ব্যাকটেরিয়ার কারণে হয়। আক্রান্ত গাছের অংশ, বৃষ্টি ও সেচের পানির মাধ্যমে ছড়াতে পারে।",
            "treatment_steps": "সুস্থ বীজ ব্যবহার করুন এবং আক্রান্ত গাছের অবশিষ্টাংশ সরিয়ে ফেলুন। অতিরিক্ত নাইট্রোজেন সার ব্যবহার করবেন না। কৃষি কর্মকর্তার পরামর্শ নিন।",
            "prevention_measures": "সম্ভব হলে রোগসহনশীল জাত চাষ করুন। জমি পরিষ্কার রাখুন এবং সুস্থ বীজ ব্যবহার করুন।"
        }
    },
    {
        "id": 2,
        "en": {
            "symptoms": "Small circular or oval brown spots appear on leaves. Older spots may have grey centres and dark margins.",
            "causes": "Brown spot is caused by Bipolaris oryzae. The fungus can survive on infected seeds and crop residues.",
            "treatment_steps": "Use healthy seeds. Remove infected crop residues and maintain balanced soil nutrition.",
            "prevention_measures": "Maintain soil fertility, use healthy seeds and manage irrigation properly."
        },
        "bn": {
            "symptoms": "পাতায় ছোট গোলাকার বা ডিম্বাকৃতির বাদামি দাগ দেখা যায়। পুরোনো দাগের মাঝখান ধূসর হতে পারে।",
            "causes": "ব্রাউন স্পট Bipolaris oryzae নামের ছত্রাকের কারণে হয়। আক্রান্ত বীজ ও ফসলের অবশিষ্টাংশে এটি বেঁচে থাকতে পারে।",
            "treatment_steps": "সুস্থ বীজ ব্যবহার করুন। আক্রান্ত ফসলের অবশিষ্টাংশ সরিয়ে ফেলুন এবং সুষম সার প্রয়োগ করুন।",
            "prevention_measures": "জমির উর্বরতা বজায় রাখুন, সুস্থ বীজ ব্যবহার করুন এবং সঠিক সেচ ব্যবস্থাপনা করুন।"
        }
    },
    {
        "id": 10,
        "en": {
            "symptoms": "Leaf blast produces elongated or diamond-shaped lesions with brown margins and grey centres. Severe infection may affect panicles.",
            "causes": "Rice blast is caused by Magnaporthe oryzae. Spores spread through air and infected crop residues.",
            "treatment_steps": "Remove infected crop residues. Avoid excessive nitrogen fertilizer and seek local agricultural advice.",
            "prevention_measures": "Use resistant varieties where available, healthy seeds and recommended fertilizer practices."
        },
        "bn": {
            "symptoms": "লিফ ব্লাস্টে পাতায় লম্বাটে বা হীরার মতো দাগ দেখা যায়। দাগের কিনারা বাদামি এবং মাঝখান ধূসর হতে পারে।",
            "causes": "ধানের ব্লাস্ট Magnaporthe oryzae নামের ছত্রাকের কারণে হয়। বাতাস ও আক্রান্ত ফসলের অবশিষ্টাংশের মাধ্যমে ছড়াতে পারে।",
            "treatment_steps": "আক্রান্ত ফসলের অবশিষ্টাংশ সরিয়ে ফেলুন। অতিরিক্ত নাইট্রোজেন সার দেবেন না এবং কৃষি কর্মকর্তার পরামর্শ নিন।",
            "prevention_measures": "সম্ভব হলে রোগসহনশীল জাত ব্যবহার করুন। সুস্থ বীজ ও সুপারিশকৃত সার ব্যবস্থাপনা অনুসরণ করুন।"
        }
    },
    {
        "id": 11,
        "en": {
            "symptoms": "Leaf scald causes pale or water-soaked areas near leaf tips. Long lesions may develop with pale centres and dark borders.",
            "causes": "Leaf scald is associated with the fungus Microdochium oryzae.",
            "treatment_steps": "Remove infected crop residues and maintain field sanitation. Consult a local agriculture officer for management advice.",
            "prevention_measures": "Use healthy seeds, maintain suitable plant spacing and remove infected residues."
        },
        "bn": {
            "symptoms": "লিফ স্কাল্ডে পাতার আগায় হালকা বা পানিভেজা দাগ দেখা যায়। পরে লম্বা দাগ তৈরি হয়, যার মাঝখান হালকা এবং কিনারা গাঢ় হয়।",
            "causes": "লিফ স্কাল্ড Microdochium oryzae নামের ছত্রাকের সঙ্গে সম্পর্কিত।",
            "treatment_steps": "আক্রান্ত ফসলের অবশিষ্টাংশ সরিয়ে ফেলুন এবং জমি পরিষ্কার রাখুন। ব্যবস্থাপনার জন্য কৃষি কর্মকর্তার পরামর্শ নিন।",
            "prevention_measures": "সুস্থ বীজ ব্যবহার করুন, উপযুক্ত দূরত্ব বজায় রাখুন এবং আক্রান্ত অবশিষ্টাংশ সরান।"
        }
    },
    {
        "id": 12,
        "en": {
            "symptoms": "Oval or irregular greenish-grey lesions appear on lower leaf sheaths near the waterline. Lesions may spread upwards.",
            "causes": "Sheath blight is caused by Rhizoctonia solani. Dense planting and humid conditions may favour disease development.",
            "treatment_steps": "Remove infected crop residues. Avoid dense planting and excessive nitrogen fertilizer. Consult an agriculture officer.",
            "prevention_measures": "Maintain recommended spacing, use balanced fertilizer and manage irrigation properly."
        },
        "bn": {
            "symptoms": "পানির কাছাকাছি নিচের পাতার খোলে ডিম্বাকার বা অনিয়মিত সবুজাভ ধূসর দাগ দেখা যায়। দাগ ওপরের দিকে ছড়াতে পারে।",
            "causes": "শীথ ব্লাইট Rhizoctonia solani নামের ছত্রাকের কারণে হয়। ঘন চারা ও আর্দ্র পরিবেশে রোগ বাড়তে পারে।",
            "treatment_steps": "আক্রান্ত ফসলের অবশিষ্টাংশ সরিয়ে ফেলুন। অতিরিক্ত ঘন করে চারা লাগাবেন না এবং কৃষি কর্মকর্তার পরামর্শ নিন।",
            "prevention_measures": "সঠিক দূরত্বে চারা লাগান, সুষম সার ব্যবহার করুন এবং সেচ ব্যবস্থাপনা ঠিক রাখুন।"
        }
    }
]

created_count = 0

for item in rice_guidance:
    disease = Disease.objects.get(disease_id=item["id"])

    for language in ["en", "bn"]:
        _, created = DiseaseGuidance.objects.get_or_create(
            disease=disease,
            language=language,
            defaults={
                **item[language],
                "source": source,
                "is_verified": False
            }
        )

        if created:
            created_count += 1

print("New Rice guidance:", created_count)
print("Total guidance:", DiseaseGuidance.objects.count())
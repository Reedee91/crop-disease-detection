import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

from core.models import Disease, DiseaseGuidance, KnowledgeSource

source = KnowledgeSource.objects.get(
    source_id=12
)

potato_guidance = [
    {
        "id": 3,
        "en": {
            "symptoms": "Early blight causes brown spots on older potato leaves. The spots often have concentric rings resembling a target. Yellowing may develop around the spots.",
            "causes": "Potato early blight is caused by the fungus Alternaria solani. The fungus can survive on infected crop debris and spread through spores.",
            "treatment_steps": "Remove severely infected leaves and crop debris where practical. Avoid overhead irrigation and keep foliage dry. Consult a local agriculture officer before using fungicides.",
            "prevention_measures": "Use healthy seed potatoes, maintain suitable plant spacing, rotate crops and remove infected plant residues after harvest."
        },
        "bn": {
            "symptoms": "আলুর আর্লি ব্লাইটে সাধারণত পুরোনো পাতায় বাদামি দাগ দেখা যায়। দাগের মধ্যে গোলাকার বলয়ের মতো রেখা থাকে এবং আশপাশে হলুদ ভাব দেখা দিতে পারে।",
            "causes": "আলুর আর্লি ব্লাইট Alternaria solani নামের ছত্রাকের কারণে হয়। আক্রান্ত ফসলের অবশিষ্টাংশে ছত্রাক বেঁচে থাকতে পারে।",
            "treatment_steps": "গুরুতর আক্রান্ত পাতা ও ফসলের অবশিষ্টাংশ সরিয়ে ফেলুন। পাতায় সরাসরি পানি দেওয়া এড়িয়ে চলুন। ছত্রাকনাশক ব্যবহারের আগে কৃষি কর্মকর্তার পরামর্শ নিন।",
            "prevention_measures": "সুস্থ বীজ আলু ব্যবহার করুন, গাছের মধ্যে উপযুক্ত দূরত্ব রাখুন, ফসল পর্যায়ক্রমে চাষ করুন এবং আক্রান্ত অবশিষ্টাংশ সরিয়ে ফেলুন।"
        }
    },
    {
        "id": 4,
        "en": {
            "symptoms": "Late blight produces water-soaked, irregular dark lesions on leaves. White fungal growth may appear on the underside of leaves during humid weather. Stems and tubers may also become infected.",
            "causes": "Potato late blight is caused by Phytophthora infestans. The pathogen spreads through infected plant material and spores carried by wind and water.",
            "treatment_steps": "Remove infected plants and plant debris carefully. Avoid moving infected tubers or plants to healthy fields. Seek immediate advice from a local agriculture officer about suitable management.",
            "prevention_measures": "Use certified healthy seed potatoes, destroy volunteer potato plants, maintain good field sanitation and avoid excessive leaf wetness."
        },
        "bn": {
            "symptoms": "লেট ব্লাইটে পাতায় পানিভেজা অনিয়মিত কালচে দাগ দেখা যায়। আর্দ্র আবহাওয়ায় পাতার নিচে সাদা ছত্রাকের মতো বৃদ্ধি দেখা যেতে পারে। কাণ্ড ও আলুও আক্রান্ত হতে পারে।",
            "causes": "আলুর লেট ব্লাইট Phytophthora infestans নামের জীবাণুর কারণে হয়। আক্রান্ত গাছের অংশ এবং বাতাস ও পানির মাধ্যমে এর স্পোর ছড়ায়।",
            "treatment_steps": "আক্রান্ত গাছ ও অবশিষ্টাংশ সতর্কভাবে সরিয়ে ফেলুন। আক্রান্ত আলু সুস্থ জমিতে নেবেন না। দ্রুত স্থানীয় কৃষি কর্মকর্তার পরামর্শ নিন।",
            "prevention_measures": "রোগমুক্ত প্রত্যয়িত বীজ আলু ব্যবহার করুন, স্বতঃস্ফূর্তভাবে জন্মানো আলুগাছ সরান, জমি পরিষ্কার রাখুন এবং পাতায় দীর্ঘসময় পানি জমে থাকা এড়িয়ে চলুন।"
        }
    }
]

created_count = 0

for item in potato_guidance:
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

print("New Potato guidance:", created_count)
print("Total guidance:", DiseaseGuidance.objects.count())
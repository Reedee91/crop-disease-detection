 
import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

from core.models import Disease, DiseaseGuidance, KnowledgeSource


# Source records: create if they do not already exist.
sources_data = {
    "leaf_mold": {
        "title": "University of Minnesota Extension - Tomato Leaf Mold",
        "url": "https://extension.umn.edu/agriculture/specialty-crops/vegetable-farming/disease-management/tomato-leaf-mold",
    },
    "bacterial_spot": {
        "title": "University of Minnesota Extension - Tomato Bacterial Spot",
        "url": "https://extension.umn.edu/agriculture/specialty-crops/vegetable-farming/disease-and-insect-management/bacterial-spot-of-tomato-and-pepper",
    },
    "late_blight": {
        "title": "UC IPM - Tomato Late Blight",
        "url": "https://ipm.ucanr.edu/agriculture/tomato/late-blight/",
    },
    "septoria": {
        "title": "University of Maryland Extension - Septoria Leaf Spot",
        "url": "https://www.extension.umd.edu/resource/septoria-leaf-spot-tomatoes",
    },
    "spider_mites": {
        "title": "University of Connecticut - Tomato Spider Mites",
        "url": "https://ipm.cahnr.uconn.edu/tomato-spider-mites/",
    },
    "target_spot": {
        "title": "Lucid Central - Tomato Target Spot",
        "url": "https://apps.lucidcentral.org/ppp/text/web_mini/entities/tomato_target_spot_163.htm",
    },
    "yellow_leaf_curl": {
        "title": "UC IPM - Tomato Yellow Leaf Curl",
        "url": "https://ipm.ucanr.edu/agriculture/tomato/tomato-yellow-leaf-curl/",
    },
    "mosaic_virus": {
        "title": "UC IPM - Tomato Mosaic Diseases",
        "url": "https://ipm.ucanr.edu/agriculture/tomato/tobacco-mosaic/",
    },
}

sources = {}

for key, data in sources_data.items():
    sources[key], _ = KnowledgeSource.objects.get_or_create(
        title=data["title"],
        defaults={
            "organization": "other",
            "reference_url": data["url"],
        }
    )


# Disease guidance data: English and Bangla.
tomato_guidance = [
    {
        "id": 5,
        "source": "leaf_mold",
        "en": {
            "symptoms": "Small pale yellow or greenish spots appear on the upper leaf surface. Olive-green or brown velvety fungal growth may develop underneath. Older leaves are usually affected first.",
            "causes": "Tomato leaf mold is caused by the fungus Passalora fulva. High humidity, poor ventilation and wet foliage favor disease development.",
            "treatment_steps": "Remove severely affected leaves and dispose of infected plant material. Improve greenhouse ventilation and reduce humidity. Avoid overhead watering. Ask a local agriculture officer before using any fungicide.",
            "prevention_measures": "Use healthy seeds and resistant varieties where available. Maintain proper plant spacing, improve airflow and clean tools and greenhouse equipment."
        },
        "bn": {
            "symptoms": "পাতার ওপরের দিকে ছোট হালকা হলুদ বা সবুজাভ দাগ দেখা যায়। পাতার নিচে জলপাই-সবুজ বা বাদামি মখমলের মতো ছত্রাকের বৃদ্ধি হতে পারে। সাধারণত পুরোনো পাতা আগে আক্রান্ত হয়।",
            "causes": "টমেটো লিফ মোল্ড Passalora fulva নামের ছত্রাকের কারণে হয়। অতিরিক্ত আর্দ্রতা, বাতাস চলাচলের অভাব এবং পাতায় পানি থাকা রোগ বাড়ায়।",
            "treatment_steps": "গুরুতর আক্রান্ত পাতা সরিয়ে নিরাপদে নষ্ট করুন। গ্রিনহাউসে বাতাস চলাচল বাড়ান এবং আর্দ্রতা কমান। পাতায় সরাসরি পানি দেওয়া এড়িয়ে চলুন। ছত্রাকনাশক ব্যবহারের আগে কৃষি কর্মকর্তার পরামর্শ নিন।",
            "prevention_measures": "সুস্থ বীজ ও সম্ভব হলে রোগপ্রতিরোধী জাত ব্যবহার করুন। গাছের মধ্যে যথেষ্ট দূরত্ব রাখুন, বাতাস চলাচল নিশ্চিত করুন এবং সরঞ্জাম পরিষ্কার রাখুন।"
        }
    },
    {
        "id": 13,
        "source": "bacterial_spot",
        "en": {
            "symptoms": "Small dark brown or black spots may appear on leaves, often with yellow halos. Spots can also occur on stems and fruits. Severe infection may cause leaf yellowing and dropping.",
            "causes": "Bacterial spot is caused by Xanthomonas species. Infected seeds, transplants, contaminated tools and splashing water can spread the bacteria.",
            "treatment_steps": "Remove severely infected plant parts when practical. Avoid handling plants while wet and avoid overhead irrigation. Use clean tools and seek local agricultural advice for further management.",
            "prevention_measures": "Use disease-free seeds and transplants. Maintain field sanitation, rotate crops, avoid working among wet plants and keep foliage dry."
        },
        "bn": {
            "symptoms": "পাতায় ছোট কালচে বাদামি বা কালো দাগ দেখা যায়। দাগের চারপাশে হলুদ বলয় থাকতে পারে। কাণ্ড ও ফলেও দাগ হতে পারে। বেশি আক্রান্ত হলে পাতা হলুদ হয়ে ঝরে যায়।",
            "causes": "বিভিন্ন Xanthomonas ব্যাকটেরিয়ার কারণে এই রোগ হয়। আক্রান্ত বীজ, চারা, দূষিত যন্ত্রপাতি এবং পানির ছিটার মাধ্যমে রোগ ছড়াতে পারে।",
            "treatment_steps": "গুরুতর আক্রান্ত গাছের অংশ সরিয়ে ফেলুন। গাছ ভেজা অবস্থায় নাড়াচাড়া করবেন না এবং ওপর থেকে পানি দেওয়া এড়িয়ে চলুন। পরিষ্কার সরঞ্জাম ব্যবহার করুন এবং স্থানীয় কৃষি কর্মকর্তার পরামর্শ নিন।",
            "prevention_measures": "রোগমুক্ত বীজ ও চারা ব্যবহার করুন। জমি পরিষ্কার রাখুন, ফসল পর্যায়ক্রমে চাষ করুন এবং পাতায় পানি জমে থাকা এড়িয়ে চলুন।"
        }
    },
    {
        "id": 15,
        "source": "late_blight",
        "en": {
            "symptoms": "Water-soaked, dark or oily-looking irregular patches appear on leaves and enlarge rapidly. White fungal growth may develop on the underside of leaves in humid conditions. Stems and fruits may also be affected.",
            "causes": "Tomato late blight is caused by Phytophthora infestans. The pathogen spreads through infected plant material and spores carried by wind and water.",
            "treatment_steps": "Remove severely infected plants and plant debris carefully. Avoid moving infected plant material to healthy fields. Seek prompt advice from a local agriculture officer about suitable disease management.",
            "prevention_measures": "Use healthy seedlings, maintain field sanitation, monitor plants during cool and wet weather and avoid prolonged leaf wetness."
        },
        "bn": {
            "symptoms": "পাতায় পানিভেজা, কালচে বা তেলতেলে অনিয়মিত দাগ দেখা যায় এবং দ্রুত ছড়িয়ে পড়ে। আর্দ্র আবহাওয়ায় পাতার নিচে সাদা ছত্রাকের বৃদ্ধি হতে পারে। কাণ্ড ও ফলও আক্রান্ত হতে পারে।",
            "causes": "টমেটোর লেট ব্লাইট Phytophthora infestans নামের জীবাণুর কারণে হয়। আক্রান্ত গাছের অংশ এবং বাতাস ও পানির মাধ্যমে এর স্পোর ছড়ায়।",
            "treatment_steps": "গুরুতর আক্রান্ত গাছ ও অবশিষ্টাংশ সতর্কভাবে সরিয়ে ফেলুন। আক্রান্ত গাছের অংশ সুস্থ জমিতে নেবেন না। রোগ ব্যবস্থাপনার জন্য দ্রুত স্থানীয় কৃষি কর্মকর্তার পরামর্শ নিন।",
            "prevention_measures": "সুস্থ চারা ব্যবহার করুন, জমি পরিষ্কার রাখুন, ঠান্ডা ও ভেজা আবহাওয়ায় নিয়মিত গাছ পরীক্ষা করুন এবং পাতায় দীর্ঘসময় পানি জমে থাকা এড়িয়ে চলুন।"
        }
    },
    {
        "id": 16,
        "source": "septoria",
        "en": {
            "symptoms": "Many small circular spots develop first on lower leaves. Spots usually have gray or tan centers with dark borders. Tiny black fungal structures may be visible inside the spots. Leaves may yellow and fall.",
            "causes": "Septoria leaf spot is caused by the fungus Septoria lycopersici. Spores spread from infected plant debris and through splashing water, especially in wet weather.",
            "treatment_steps": "Remove infected lower leaves carefully. Dispose of diseased plant debris and avoid overhead watering. Consult a local agriculture officer if the disease continues to spread.",
            "prevention_measures": "Provide adequate spacing and airflow. Mulch the soil to reduce water splash, water at the plant base and remove infected crop residues after harvest."
        },
        "bn": {
            "symptoms": "প্রথমে নিচের পাতায় অনেক ছোট গোলাকার দাগ দেখা যায়। দাগের মাঝখান ধূসর বা হালকা বাদামি এবং চারপাশ গাঢ় রঙের হয়। দাগের মধ্যে ছোট কালো ছত্রাকের গঠন দেখা যেতে পারে। পাতা হলুদ হয়ে ঝরে পড়ে।",
            "causes": "সেপ্টোরিয়া লিফ স্পট Septoria lycopersici নামের ছত্রাকের কারণে হয়। আক্রান্ত গাছের অবশিষ্টাংশ ও পানির ছিটার মাধ্যমে রোগ ছড়ায়।",
            "treatment_steps": "আক্রান্ত নিচের পাতা সতর্কভাবে সরিয়ে ফেলুন। রোগাক্রান্ত অবশিষ্টাংশ নষ্ট করুন এবং ওপর থেকে পানি দেওয়া এড়িয়ে চলুন। রোগ ছড়াতে থাকলে কৃষি কর্মকর্তার পরামর্শ নিন।",
            "prevention_measures": "গাছের মধ্যে যথেষ্ট দূরত্ব ও বাতাস চলাচল নিশ্চিত করুন। মাটিতে মালচ ব্যবহার করুন, গাছের গোড়ায় পানি দিন এবং ফসল কাটার পর আক্রান্ত অংশ সরিয়ে ফেলুন।"
        }
    },
    {
        "id": 17,
        "source": "spider_mites",
        "en": {
            "symptoms": "Tiny yellow or white speckles appear on leaves. Fine webbing may be visible on the underside of leaves during heavy infestation. Leaves may turn bronze, dry and fall.",
            "causes": "Spider mites, commonly the two-spotted spider mite, feed on plant cells. Hot and dry conditions can encourage rapid population growth.",
            "treatment_steps": "Inspect the undersides of leaves carefully. Remove heavily infested leaves where practical and wash plants with a controlled stream of water. Protect beneficial insects and seek local advice before applying a miticide.",
            "prevention_measures": "Inspect seedlings before planting, monitor leaves regularly, reduce dusty conditions and conserve natural predators such as predatory mites and lady beetles."
        },
        "bn": {
            "symptoms": "পাতায় অসংখ্য ছোট হলুদ বা সাদা বিন্দুর মতো দাগ দেখা যায়। বেশি আক্রমণে পাতার নিচে সূক্ষ্ম জালের মতো অংশ দেখা যেতে পারে। পাতা তামাটে রঙের, শুকনো হয়ে ঝরে পড়ে।",
            "causes": "স্পাইডার মাইট, বিশেষ করে Two-spotted spider mite, পাতার কোষের রস খেয়ে ক্ষতি করে। গরম ও শুষ্ক আবহাওয়ায় এদের সংখ্যা দ্রুত বাড়তে পারে।",
            "treatment_steps": "পাতার নিচের অংশ ভালোভাবে পরীক্ষা করুন। বেশি আক্রান্ত পাতা সম্ভব হলে সরিয়ে ফেলুন এবং নিয়ন্ত্রিত পানির ধারা দিয়ে পাতা পরিষ্কার করুন। উপকারী পোকা সংরক্ষণ করুন এবং মাইটনাশক ব্যবহারের আগে স্থানীয় পরামর্শ নিন।",
            "prevention_measures": "রোপণের আগে চারা পরীক্ষা করুন, নিয়মিত পাতা পর্যবেক্ষণ করুন, ধুলাবালি কমান এবং শিকারি মাইট ও লেডিবাগের মতো উপকারী প্রাণী সংরক্ষণ করুন।"
        }
    },
    {
        "id": 18,
        "source": "target_spot",
        "en": {
            "symptoms": "Brown circular or irregular leaf spots may develop concentric rings. Older leaves are often affected first, and severe infection can cause rapid leaf drying and defoliation.",
            "causes": "Tomato target spot is caused by the fungus Corynespora cassiicola. Spores can spread through wind-driven rain and infected plant material.",
            "treatment_steps": "Remove infected leaves and crop residues where practical. Avoid planting new tomato crops next to heavily infected old crops. Seek local agricultural advice about suitable control measures.",
            "prevention_measures": "Inspect seedlings before transplanting, maintain good spacing, remove infected crop residues after harvest and rotate crops with suitable non-host crops."
        },
        "bn": {
            "symptoms": "পাতায় বাদামি গোলাকার বা অনিয়মিত দাগ দেখা যায়। দাগের মধ্যে একাধিক বলয়ের মতো রেখা থাকতে পারে। সাধারণত পুরোনো পাতা আগে আক্রান্ত হয় এবং বেশি সংক্রমণে পাতা শুকিয়ে ঝরে যায়।",
            "causes": "টমেটো টার্গেট স্পট Corynespora cassiicola নামের ছত্রাকের কারণে হয়। বাতাসে বৃষ্টির ছিটা ও আক্রান্ত গাছের অংশের মাধ্যমে রোগ ছড়াতে পারে।",
            "treatment_steps": "আক্রান্ত পাতা ও ফসলের অবশিষ্টাংশ সরিয়ে ফেলুন। বেশি আক্রান্ত পুরোনো টমেটো জমির পাশে নতুন চারা লাগানো এড়িয়ে চলুন। উপযুক্ত ব্যবস্থাপনার জন্য স্থানীয় কৃষি কর্মকর্তার পরামর্শ নিন।",
            "prevention_measures": "চারা রোপণের আগে পরীক্ষা করুন, গাছের মধ্যে যথেষ্ট দূরত্ব রাখুন, ফসল কাটার পর আক্রান্ত অংশ সরান এবং উপযুক্ত বিকল্প ফসলের সঙ্গে পর্যায়ক্রমে চাষ করুন।"
        }
    },
    {
        "id": 19,
        "source": "yellow_leaf_curl",
        "en": {
            "symptoms": "Young leaves become small, curl upward and develop yellow margins or areas between veins. Plants may become stunted, bushy and produce fewer flowers and fruits.",
            "causes": "Tomato yellow leaf curl is caused by Tomato yellow leaf curl virus. The virus is commonly transmitted by infected whiteflies.",
            "treatment_steps": "There is no curative treatment for an infected plant. Remove severely affected plants where appropriate and control whiteflies using locally recommended integrated pest management practices.",
            "prevention_measures": "Use healthy seedlings, monitor and manage whiteflies, remove infected volunteer tomato plants and control weeds that may host the virus or its insect vector."
        },
        "bn": {
            "symptoms": "নতুন পাতা ছোট হয়ে যায়, ওপরের দিকে কুঁকড়ে যায় এবং পাতার কিনারা বা শিরার মাঝখানে হলুদ রং দেখা যায়। গাছের বৃদ্ধি কমে যায়, ঝোপালো হয় এবং ফুল ও ফল কম ধরে।",
            "causes": "টমেটো ইয়েলো লিফ কার্ল Tomato yellow leaf curl virus-এর কারণে হয়। সাধারণত আক্রান্ত সাদা মাছি বা Whitefly-এর মাধ্যমে ভাইরাস ছড়ায়।",
            "treatment_steps": "আক্রান্ত গাছের ভাইরাস দূর করার নিরাময়মূলক চিকিৎসা নেই। প্রয়োজন হলে গুরুতর আক্রান্ত গাছ সরিয়ে ফেলুন এবং স্থানীয়ভাবে সুপারিশকৃত সমন্বিত পদ্ধতিতে সাদা মাছি নিয়ন্ত্রণ করুন।",
            "prevention_measures": "সুস্থ চারা ব্যবহার করুন, সাদা মাছি নিয়মিত পর্যবেক্ষণ ও নিয়ন্ত্রণ করুন, আক্রান্ত স্বতঃস্ফূর্ত টমেটোগাছ সরান এবং ভাইরাস বা বাহক পোকার আশ্রয় হতে পারে এমন আগাছা নিয়ন্ত্রণ করুন।"
        }
    },
    {
        "id": 20,
        "source": "mosaic_virus",
        "en": {
            "symptoms": "Leaves may show light and dark green mosaic patterns, curling or distortion. Plants may become stunted, and fruits can develop uneven color or deformities.",
            "causes": "Tomato mosaic virus is caused by Tomato mosaic virus (ToMV). It can spread through infected seeds, plant debris, contaminated tools and handling of infected plants.",
            "treatment_steps": "There is no cure for virus-infected plants. Remove severely infected plants where appropriate. Clean hands and tools before handling healthy plants and seek expert advice if the diagnosis is uncertain.",
            "prevention_measures": "Use healthy virus-free seeds and seedlings, clean tools regularly, remove infected plant debris and avoid handling healthy plants immediately after infected plants."
        },
        "bn": {
            "symptoms": "পাতায় হালকা ও গাঢ় সবুজ রঙের মোজাইক নকশা দেখা যায়। পাতা কুঁকড়ে বা বিকৃত হতে পারে। গাছের বৃদ্ধি কমে যায় এবং ফলে অসম রং বা বিকৃতি দেখা দিতে পারে।",
            "causes": "টমেটো মোজাইক ভাইরাস (ToMV) এই রোগের কারণ। আক্রান্ত বীজ, গাছের অবশিষ্টাংশ, দূষিত সরঞ্জাম এবং আক্রান্ত গাছ স্পর্শ করার মাধ্যমে ভাইরাস ছড়াতে পারে।",
            "treatment_steps": "ভাইরাস আক্রান্ত গাছের নিরাময়মূলক চিকিৎসা নেই। প্রয়োজন হলে গুরুতর আক্রান্ত গাছ সরিয়ে ফেলুন। সুস্থ গাছ ধরার আগে হাত ও সরঞ্জাম পরিষ্কার করুন এবং রোগ শনাক্তকরণে সন্দেহ থাকলে বিশেষজ্ঞের পরামর্শ নিন।",
            "prevention_measures": "ভাইরাসমুক্ত সুস্থ বীজ ও চারা ব্যবহার করুন, সরঞ্জাম নিয়মিত পরিষ্কার করুন, আক্রান্ত গাছের অবশিষ্টাংশ সরিয়ে ফেলুন এবং আক্রান্ত গাছ ধরার পরপরই সুস্থ গাছ ধরবেন না।"
        }
    }
]


created_count = 0

for item in tomato_guidance:
    disease = Disease.objects.get(disease_id=item["id"])
    source = sources[item["source"]]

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


print("New Tomato guidance:", created_count)
print("Total guidance:", DiseaseGuidance.objects.count())
print(
    "Unverified guidance:",
    DiseaseGuidance.objects.filter(is_verified=False).count()
)

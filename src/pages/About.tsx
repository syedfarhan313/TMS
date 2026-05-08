import React from 'react';
import { motion } from 'framer-motion';
import { Target, Heart } from 'lucide-react';
import aboutSchoolImage from '../../image/directer picture.png';
export function About() {
  return (
    <div className="pt-10 pb-16 md:pb-24">
      {/* Header */}
      <div className="bg-primary-900 text-white py-16 md:py-20 mb-12 md:mb-16">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <motion.h1
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="text-4xl md:text-6xl font-bold mb-6">
            
            About Us
          </motion.h1>
          <div className="overflow-hidden rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-3">
            <div className="about-ticker whitespace-nowrap text-sm md:text-base font-semibold tracking-wide">
              <span className="mx-8">TMS Family</span>
              <span className="mx-8">ٹی ایم ایس فیملی کے بانی حاجی فخر الاسلام (مرحوم)</span>
              <span className="mx-8">وہ ایک دیندار شخصیت اور ریٹائرڈ آرمی آفیسر تھے</span>
              <span className="mx-8">ہمارا مقصد بہترین تعلیم، اچھے اخلاق، اور بہترین انسان تیار کرنا ہے</span>
              <span className="mx-8">ہماری کوشش ہے کہ طلبہ کو بہترین دنیا کے ساتھ بہترین آخرت بھی دی جائے</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12">
          <motion.div
            initial={{
              opacity: 0,
              y: 18
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.5
            }}
            className="max-w-4xl mx-auto rounded-[2rem] border border-primary-100 bg-white/95 shadow-lg p-8 md:p-12 text-center"
            style={{
              fontFamily: '"Noto Nastaliq Urdu", "Noto Naskh Arabic", serif'
            }}>
            <p className="text-xs font-bold tracking-[0.35em] text-primary-600 uppercase mb-4">
              TMS Family
            </p>
            <h2 className="text-2xl md:text-4xl leading-[2.2] text-slate-900 mb-6">
              ٹی ایم ایس فیملی کے بانی حاجی فخر الاسلام (مرحوم) تھے۔
            </h2>
            <div className="mx-auto max-w-3xl text-lg md:text-2xl leading-[2.2] text-slate-700 space-y-5">
              <p>
                وہ ایک دیندار شخصیت اور ریٹائرڈ آرمی آفیسر تھے، جنہوں نے دبئی
                میں بھی اپنی خدمات انجام دیں۔
              </p>
              <p>
                ہمارا مقصد صرف بہترین تعلیم دینا نہیں بلکہ اچھے اخلاق اور
                بہترین انسان تیار کرنا ہے۔
              </p>
              <p>
                ہم صرف پیسہ کمانے پر یقین نہیں رکھتے بلکہ اخلاص، اچھی سوچ اور
                بہترین کردار کو اصل کامیابی سمجھتے ہیں۔
              </p>
              <p>
                ہماری کوشش ہے کہ طلبہ کو بہترین دنیا کے ساتھ بہترین آخرت کی
                بھی تیاری دی جائے۔
              </p>
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
            
            <div className="bg-primary-50 w-16 h-16 rounded-2xl flex items-center justify-center text-primary-600 mb-6">
              <Target size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Our Mission
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              To provide complete education, strong character, and a respectful
              learning environment where students can grow academically, morally,
              and spiritually.
            </p>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: 0.1
            }}
            className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
            
            <div className="bg-accent-50 w-16 h-16 rounded-2xl flex items-center justify-center text-accent-600 mb-6">
              <Heart size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Our Vision
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              To become a leading educational institution that shapes confident,
              honest, and compassionate students who serve their families, their
              community, and their faith.
            </p>
          </motion.div>
        </div>

        {/* Director Message */}
        <div className="bg-slate-50 rounded-3xl overflow-hidden mb-24 border border-slate-200">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-2/5 relative min-h-[420px] bg-slate-200">
              <img
                src={aboutSchoolImage}
                alt="Director"
                className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="lg:w-3/5 p-10 md:p-16">
              <h2 className="text-sm font-bold text-primary-600 tracking-widest uppercase mb-3">
                Director's Message
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                Zahoor-ul-Islam
              </h3>
              <p className="text-slate-500 italic mb-8">Geoscientist</p>

              <div className="prose prose-lg text-slate-600 font-serif">
                <p>
                  ٹی ایم ایس میں ہم چاہتے ہیں کہ ہر بچہ علم کے ساتھ سچائی،
                  ادب، اور اچھے کردار میں بھی مضبوط ہو۔
                </p>
                <p>
                  ہماری کوشش ہے کہ تعلیم کو صرف کتابوں تک محدود نہ رکھا جائے
                  بلکہ اسے زندگی کی عملی تربیت بنایا جائے۔
                </p>
                <p>
                  والدین اور اساتذہ کا ساتھ بچوں کی کامیابی کی بنیاد ہے۔
                  صفائی، احترام اور اچھے آداب ہماری تربیت کا حصہ ہیں۔
                </p>
                <p>
                  ہم چاہتے ہیں کہ ہر طالب علم بہترین دنیا کے ساتھ بہترین
                  آخرت کی تیاری بھی کر سکے۔
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* History Timeline */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">
            Our Journey
          </h2>

          <div className="space-y-12">
            {[
            {
              year: '1996',
              title: 'Foundation',
              desc: 'Muhammad Campus established with a vision for quality education.'
            },
            {
              year: '2005',
              title: 'Expansion',
              desc: 'Opened Ayesha Siddiqua Campus to provide dedicated facilities for girls.'
            },
            {
              year: '2012',
              title: 'Islamic Integration',
              desc: 'Inaugurated Baitul Huffaz Campus focusing on Hifz and Islamic studies alongside modern education.'
            },
            {
              year: '2024',
              title: 'Digital Transformation',
              desc: 'Launched comprehensive portal system connecting all campuses.'
            }].
            map((item, index) =>
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -20 : 20
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              className="flex flex-col md:flex-row gap-6 items-start relative">
              
                <div className="md:w-32 flex-shrink-0">
                  <span className="text-3xl font-bold text-primary-700">
                    {item.year}
                  </span>
                </div>
                <div className="hidden md:block w-px h-full bg-slate-200 absolute left-32 top-8 bottom-[-3rem]" />
                <div className="md:w-8 h-8 rounded-full bg-accent-400 border-4 border-white shadow-sm z-10 hidden md:block mt-1" />
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex-grow">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600">{item.desc}</p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>);

}

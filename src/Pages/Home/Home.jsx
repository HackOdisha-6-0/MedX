import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "../PagesStyle.css";
import "../../Components/Buttons/Swiper-Button-Style/Swiper-Buttons-Style.css";
import landingImage from "../../assets/Home/landing.png";
import googlePlayIcon from "../../assets/Home/icons8-google-play-store-96.png";
import appStoreIcon from "../../assets/Home/icons8-ios-100.png";
import doctors from "../../assets/Home/doctors/doctor-nurse-special-equipment.jpg";
import doctor_1 from "../../assets/Home/doctors/doctor-1.webp";
import doctor_2 from "../../assets/Home/doctors/woman-nurse-doxcbox.png";
import mobileApp from "../../assets/Home/FuturHealth-Review-4.jpg";
import { AFRICAN_DISEASE_PROTOCOLS } from "../../data/africanDiseasesData";

const Home = () => {
  return (
    <div className="home-page font-sans text-gray-800">
      {/* African Union & Hackathon Notification Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white text-xs py-2 px-4 text-center">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-2">
          <span className="bg-emerald-600 font-bold px-2 py-0.5 rounded text-[10px] tracking-wider uppercase">
            African Union
          </span>
          <span className="font-medium">
            AI for All Hackathon Participant · AYAB-DRR · Stellenbosch University · Anna Lindh Foundation · Co-funded by the EU
          </span>
          <Link
            to="/ask"
            className="underline text-teal-300 hover:text-white font-semibold ml-2">
            Try MedX AI Assistant →
          </Link>
        </div>
      </div>

      {/* Hero / Landing Section */}
      <section className="landing min-h-screen h-full main-bg relative overflow-hidden z-0 pt-16 pb-12 flex items-center justify-center px-5">
        <div className="container mx-auto h-full flex items-center justify-between gap-10 flex-col-reverse lg:flex-row">
          <div className="left-side h-full flex flex-col justify-center items-center lg:items-start text-center lg:text-left gap-5 w-full lg:w-lg">
            <div className="inline-flex items-center gap-2 bg-teal-100/80 border border-teal-300 text-teal-900 px-3.5 py-1 rounded-full text-xs font-bold shadow-sm">
              <i className="fa-solid fa-earth-africa text-teal-700"></i>
              <span>Smart Healthcare Platform for Africa</span>
            </div>

            <h1 className="text-4xl font-extrabold md:text-5xl text-gray-900 leading-tight">
              Making Healthcare Accessible, Fast & Reliable for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-[#19A7CE]">
                Everyone
              </span>
            </h1>

            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              MedX bridges the healthcare divide across Africa by combining verified AI medical guidance, certified doctor consultations, digital prescriptions, and e-pharmacy services into one unified ecosystem.
            </p>

            <div className="buttons flex gap-4 w-full md:flex-nowrap flex-wrap pt-2">
              <Link
                to="/ask"
                className="bg-gradient-to-r from-teal-600 to-[#148AA1] hover:from-teal-700 hover:to-[#11768a] text-white py-3.5 px-6 rounded-xl font-bold text-center shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 min-w-[200px] w-full">
                <i className="fa-solid fa-wand-magic-sparkles"></i>
                <span>Ask MedX AI</span>
              </Link>
              <Link
                to="/doctors"
                className="bg-white border-2 border-teal-600 text-teal-700 hover:bg-teal-50 py-3.5 px-6 rounded-xl font-bold text-center shadow-md transition-all flex items-center justify-center gap-2 min-w-[200px] w-full">
                <span>Book Doctor</span>
                <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>

            {/* Impact Metric Counters */}
            <div className="info-of-website grid grid-cols-3 gap-6 mt-4 pt-4 border-t border-gray-200/80 w-full">
              <div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-teal-800">54</h3>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">African States Target</p>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-teal-800">WHO/CDC</h3>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Clinical Protocols</p>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-teal-800">24/7</h3>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">AI Triage & Access</p>
              </div>
            </div>
          </div>

          <div className="right-side relative lg:absolute bottom-0 right-0 md:block w-full md:w-auto h-auto -z-10">
            <div className="img">
              <img
                src={landingImage}
                alt="MedX Healthcare"
                className="lg:h-[calc(100vh-120px)] object-cover mix-blend-darken mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* African Endemic & Epidemic Disease Hub */}
      <section className="py-16 bg-gradient-to-b from-white to-slate-50 border-y border-gray-200">
        <div className="container mx-auto px-5">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-teal-700 font-bold text-xs uppercase tracking-wider mb-2">
                <i className="fa-solid fa-shield-virus"></i>
                <span>Public Health Priorities</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                African Endemic Disease Protocols
              </h2>
              <p className="text-gray-600 text-sm md:text-base mt-2 max-w-2xl">
                Immediate clinical protocols, diagnostic testing steps, and WHO-grounded first-line treatment guidelines for major African public health concerns.
              </p>
            </div>
            <Link
              to="/ask"
              className="inline-flex items-center gap-2 bg-teal-50 border border-teal-300 text-teal-800 hover:bg-teal-100 px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap">
              <span>Explore AI Clinical Triage</span>
              <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.values(AFRICAN_DISEASE_PROTOCOLS).map((disease) => (
              <div
                key={disease.id}
                className="bg-white border border-gray-200 hover:border-teal-400 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-100">
                      {disease.badge}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">
                      {disease.name_ar}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {disease.title}
                  </h3>
                  <p className="text-xs text-teal-700 font-semibold mb-3">
                    Transmission: {disease.transmission}
                  </p>

                  <div className="space-y-2 text-xs text-gray-600">
                    <p>
                      <strong className="text-gray-900">First-Line:</strong>{" "}
                      {disease.firstLineTreatment}
                    </p>
                    <p>
                      <strong className="text-gray-900">Key Diagnostic:</strong>{" "}
                      {disease.diagnostics || "Clinical and laboratory evaluation"}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    to="/ask"
                    className="text-xs font-bold text-teal-600 hover:text-teal-800 flex items-center gap-1">
                    <span>Ask AI Protocol</span>
                    <i className="fa-solid fa-chevron-right text-[10px]"></i>
                  </Link>
                  <Link
                    to="/doctors"
                    className="text-xs font-semibold text-gray-500 hover:text-gray-700">
                    Find Specialist
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Complete Healthcare Journey */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              The Complete Healthcare Journey
            </h2>
            <p className="text-gray-600 text-sm md:text-base mt-3">
              One unified digital platform guiding patients from initial AI triage to professional doctor consultation and medication delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-teal-50/60 border border-teal-100 text-center flex flex-col items-center">
              <div className="w-14 h-14 bg-teal-600 text-white rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-md">
                1
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">AI Medical Assistant</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                24/7 instant symptom checks, WHO protocol guidance, and red-flag emergency detection.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-cyan-50/60 border border-cyan-100 text-center flex flex-col items-center">
              <div className="w-14 h-14 bg-[#19A7CE] text-white rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-md">
                2
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Online Consultations</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Connect with certified specialists across Africa without long travel times or waiting rooms.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-center flex flex-col items-center">
              <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-md">
                3
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Digital Prescriptions</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Structured digital e-Rx issued instantly, reducing paper loss and counterfeit risks.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-emerald-50/60 border border-emerald-100 text-center flex flex-col items-center">
              <div className="w-14 h-14 bg-emerald-600 text-white rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-md">
                4
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">E-Pharmacy & Labs</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Direct medication ordering, pharmacy dispatch, and diagnostic laboratory discovery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Impact & Inclusivity */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="container mx-auto px-5 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-teal-400 font-bold text-xs uppercase tracking-wider">
              Social Impact & Inclusion
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold mt-2">
              Healthcare Without Borders or Barriers
            </h2>
            <p className="text-gray-400 text-sm md:text-base mt-3">
              MedX is engineered to serve vulnerable populations and reduce systemic healthcare access gaps across the African continent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="bg-slate-800/90 border border-slate-700 p-5 rounded-2xl text-center">
              <div className="text-3xl mb-3">♿</div>
              <h3 className="font-bold text-sm mb-1">People with Disabilities</h3>
              <p className="text-xs text-gray-400">Remote digital access reducing difficult physical travel.</p>
            </div>

            <div className="bg-slate-800/90 border border-slate-700 p-5 rounded-2xl text-center">
              <div className="text-3xl mb-3">👩</div>
              <h3 className="font-bold text-sm mb-1">Women & Families</h3>
              <p className="text-xs text-gray-400">Private, dignified maternal and reproductive health consultations.</p>
            </div>

            <div className="bg-slate-800/90 border border-slate-700 p-5 rounded-2xl text-center">
              <div className="text-3xl mb-3">👶</div>
              <h3 className="font-bold text-sm mb-1">Children & Infants</h3>
              <p className="text-xs text-gray-400">Rapid pediatric fever and dehydration triage using WHO IMCI standards.</p>
            </div>

            <div className="bg-slate-800/90 border border-slate-700 p-5 rounded-2xl text-center">
              <div className="text-3xl mb-3">👴</div>
              <h3 className="font-bold text-sm mb-1">Elderly Patients</h3>
              <p className="text-xs text-gray-400">Continuous chronic disease monitoring and digital medication refills.</p>
            </div>

            <div className="bg-slate-800/90 border border-slate-700 p-5 rounded-2xl text-center">
              <div className="text-3xl mb-3">🌍</div>
              <h3 className="font-bold text-sm mb-1">Underserved Communities</h3>
              <p className="text-xs text-gray-400">Equitable healthcare access regardless of geography or infrastructure.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Doctors Swiper */}
      <section className="doctors py-20 bg-white">
        <div className="container mx-auto px-5 overflow-x-hidden">
          <div className="title text-center max-w-xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
              Certified Healthcare Professionals
            </h2>
            <p className="text-gray-500 text-sm">
              Our network of certified physicians and specialists across Egypt and Africa provide compassionate, real-time medical care.
            </p>
          </div>

          <Swiper
            slidesPerView={3}
            spaceBetween={20}
            initialSlide={0}
            modules={[Navigation]}
            navigation={true}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 10 },
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 30 },
            }}
            className="mySwiper flex gap-5">
            <SwiperSlide className="slideContent">
              <div className="doctor-item p-5 bg-teal-50/50 rounded-2xl text-center flex flex-col items-center gap-5 border border-teal-100">
                <img
                  src={doctor_1}
                  alt="Dr. Sarah Johnson"
                  className="w-full h-56 object-cover rounded-xl"
                />
                <div className="info flex items-center justify-between bg-white p-4 rounded-xl shadow-md -mt-10 w-full">
                  <div className="text-left">
                    <h3 className="text-base font-bold text-gray-900">Dr. Sarah Johnson</h3>
                    <p className="text-xs text-teal-600 font-medium">Infectious Diseases</p>
                  </div>
                  <Link
                    to="/doctors"
                    className="bg-teal-600 text-white p-2.5 rounded-full hover:bg-teal-700 transition-colors">
                    <i className="fa-solid fa-calendar-check text-xs"></i>
                  </Link>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide className="slideContent">
              <div className="doctor-item p-5 bg-teal-50/50 rounded-2xl text-center flex flex-col items-center gap-5 border border-teal-100">
                <img
                  src={doctor_1}
                  alt="Dr. Ahmed Hassan"
                  className="w-full h-56 object-cover rounded-xl"
                />
                <div className="info flex items-center justify-between bg-white p-4 rounded-xl shadow-md -mt-10 w-full">
                  <div className="text-left">
                    <h3 className="text-base font-bold text-gray-900">Dr. Ahmed Hassan</h3>
                    <p className="text-xs text-teal-600 font-medium">Internal Medicine & Tropical Diseases</p>
                  </div>
                  <Link
                    to="/doctors"
                    className="bg-teal-600 text-white p-2.5 rounded-full hover:bg-teal-700 transition-colors">
                    <i className="fa-solid fa-calendar-check text-xs"></i>
                  </Link>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide className="slideContent">
              <div className="doctor-item p-5 bg-teal-50/50 rounded-2xl text-center flex flex-col items-center gap-5 border border-teal-100">
                <img
                  src={doctor_1}
                  alt="Dr. Emily Chen"
                  className="w-full h-56 object-cover rounded-xl"
                />
                <div className="info flex items-center justify-between bg-white p-4 rounded-xl shadow-md -mt-10 w-full">
                  <div className="text-left">
                    <h3 className="text-base font-bold text-gray-900">Dr. Emily Chen</h3>
                    <p className="text-xs text-teal-600 font-medium">Pediatrics & Neonatology</p>
                  </div>
                  <Link
                    to="/doctors"
                    className="bg-teal-600 text-white p-2.5 rounded-full hover:bg-teal-700 transition-colors">
                    <i className="fa-solid fa-calendar-check text-xs"></i>
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </section>

      {/* Mobile & Offline Access Banner */}
      <section className="app-info bg-gradient-to-r from-teal-800 to-slate-900 text-white py-16">
        <div className="container mx-auto px-5 rounded-xl flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-content w-full md:w-1/2 space-y-4">
            <span className="text-teal-300 font-bold text-xs uppercase tracking-wider">
              Cross-Platform & Offline Access
            </span>
            <h2 className="text-3xl lg:text-4xl font-extrabold leading-tight">
              Healthcare at Your Fingertips Anywhere in Africa
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Designed with low-bandwidth and offline-first capabilities to ensure uninterrupted medical guidance even in remote rural areas with intermittent connectivity.
            </p>
            <div className="flex gap-4 pt-2 flex-wrap">
              <Link
                to="/ask"
                className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md transition-all flex items-center gap-2">
                <i className="fa-solid fa-laptop-medical"></i>
                <span>Launch Web Platform</span>
              </Link>
              <Link
                to="/about"
                className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2">
                <i className="fa-solid fa-circle-info"></i>
                <span>Learn More</span>
              </Link>
            </div>
          </div>
          <div className="image w-full md:w-1/2 flex justify-center">
            <img
              src={mobileApp}
              alt="MedX Mobile Experience"
              className="max-h-[380px] w-auto object-cover rounded-2xl shadow-2xl border-4 border-slate-700/50"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

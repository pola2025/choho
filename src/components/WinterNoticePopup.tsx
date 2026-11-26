"use client";

import { useState, useEffect, useCallback } from "react";
import { X, Snowflake, Phone } from "lucide-react";

/**
 * 겨울철 이용 안내 팝업 (z-90 = 홈 팝업 최상단, 단체 소음 안내 z-70보다 앞).
 * 1순위 공지: 동파 예방 물소리 + 마을 썰매장 조설기 소리.
 * 바베큐: Forest 계열과 호수뷰는 장소가 달라 객실별로 나눠 적는다.
 * 문구 원본: 2025-26 겨울 CombinedWinterPopup의 WinterNoticeCard.
 */
export function WinterNoticePopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hideUntil = localStorage.getItem("winterNoticePopupHideUntil");
    if (hideUntil && new Date() < new Date(hideUntil)) return;
    const timer = setTimeout(() => setIsOpen(true), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = useCallback(() => setIsOpen(false), []);

  const handleHideToday = useCallback(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    localStorage.setItem("winterNoticePopupHideUntil", tomorrow.toISOString());
    setIsOpen(false);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-fade-in-up my-auto">
        <div className="h-1.5 bg-gradient-to-r from-brand-300 via-brand-200 to-brand-300" />

        <button
          onClick={handleClose}
          className="absolute top-4 right-3 z-20 w-8 h-8 bg-stone-100 hover:bg-stone-200 rounded-full flex items-center justify-center transition-colors"
          aria-label="닫기"
        >
          <X className="w-5 h-5 text-stone-600" />
        </button>

        <div className="p-5 md:p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center border border-brand-100">
              <Snowflake className="w-5 h-5 text-brand-500" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-800">겨울철 이용 안내</h2>
              <p className="text-xs text-stone-500">이용에 참고 부탁드립니다</p>
            </div>
          </div>

          {/* 1순위: 동파 예방 물소리 */}
          <div className="bg-brand-50 border border-brand-200 rounded-xl p-4 mb-3">
            <div className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-brand-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </span>
              <div>
                <h3 className="font-bold text-brand-800 text-base mb-1.5 break-keep">
                  겨울철 소음 안내
                </h3>
                <div className="space-y-2 text-sm text-brand-700 leading-relaxed break-keep">
                  <p>
                    <span className="block font-semibold text-brand-800">동파 예방 물소리</span>
                    겨울철 수도배관 동파를 예방하는 조치로 객실에서 물 흐르는 소리가 날 수 있습니다.
                    고장이 아니니 안심하셔도 됩니다.
                  </p>
                  <p>
                    <span className="block font-semibold text-brand-800">썰매장 조설기 소리</span>
                    마을 썰매장에서 인공눈을 만드는 조설기를 돌리면 그 소리가 골짜기를 따라 객실까지
                    들릴 수 있습니다.
                  </p>
                  <p>양해 부탁드립니다.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2 mb-5">
            <div className="bg-stone-50 border border-stone-200 rounded-xl p-3">
              <div className="flex items-start gap-2.5">
                <span className="flex-shrink-0 w-5 h-5 bg-stone-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  2
                </span>
                <div>
                  <h3 className="font-semibold text-stone-800 text-sm break-keep">
                    겨울철 바베큐 안내
                  </h3>
                  <div className="space-y-1.5 text-xs text-stone-600 leading-relaxed mt-0.5 break-keep">
                    <p>
                      <span className="block font-semibold text-stone-700">
                        Forest / Forest Mini 객실
                      </span>
                      숯불 바베큐는 객실 바로 아래 지정 장소에서 이용해 주세요. 가스버너는 영하권이
                      아닐 때는 테라스에서 쓸 수 있습니다. 영하권에는 테라스에서 불이 붙지 않으니
                      몽고텐트에서 이용해 주세요.
                    </p>
                    <p>
                      <span className="block font-semibold text-stone-700">호수뷰 객실</span>
                      숯불 바베큐는 객실 바로 앞 지정 장소에서 이용해 주세요.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-stone-50 border border-stone-200 rounded-xl p-3">
              <div className="flex items-start gap-2.5">
                <span className="flex-shrink-0 w-5 h-5 bg-stone-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  3
                </span>
                <div>
                  <h3 className="font-semibold text-stone-800 text-sm break-keep">
                    수압 및 온수 안내
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed mt-0.5 break-keep">
                    객실 특성상 일시적으로 원활하지 않을 수 있습니다. 문제가 생기면 관리자에게
                    연락해 주세요. 바로 점검해 드립니다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <a
            href="tel:010-7932-0029"
            className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4" />
            객실관리자 문의하기
          </a>
          <p className="text-center text-xs text-stone-500 mt-2">010-7932-0029</p>

          <button
            onClick={handleHideToday}
            className="w-full py-2.5 mt-2 text-xs text-stone-500 hover:text-stone-700 transition-colors"
          >
            오늘 하루 보지 않기
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import { X, Snowflake, Phone } from "lucide-react";

/**
 * 겨울철 이용 안내 팝업 (z-90 = 홈 팝업 최상단, 단체 소음 안내 z-70보다 앞).
 * 1순위 공지: 동파 예방 조치로 객실에서 물 흐르는 소리가 날 수 있음.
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
                <h3 className="font-bold text-brand-800 text-base mb-1 break-keep">
                  동파 예방을 위한 물소리 발생
                </h3>
                <p className="text-sm text-brand-700 leading-relaxed break-keep">
                  겨울철 수도배관 동파를 예방하는 조치로 객실에서 물 흐르는 소리가 날 수 있습니다.
                  고장이 아니니 양해 부탁드립니다.
                </p>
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
                    영하권 한파에는 테라스 그릴 사용 불가
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed mt-0.5 break-keep">
                    버너그릴은 한파에 착화가 되지 않습니다. 한파에는 별도로 안내해 드립니다.
                  </p>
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

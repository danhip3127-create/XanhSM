import React, { useState } from 'react';
import { Award, Leaf, Gift, ChevronRight, User, Compass, Zap, Flame, Sparkles } from 'lucide-react';
import { mockLeaderboard } from '../data/campaigns';

export default function CampaignInteractions({ type }: { type: 'footprint' | 'ridesave' }) {
  // Footprint tracker state
  const [km, setKm] = useState<number>(120);
  const [points, setPoints] = useState<number>(1200);
  const [redeemedVouchers, setRedeemedVouchers] = useState<string[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [lastRedeemed, setLastRedeemed] = useState('');

  // Ride Save states
  const [trips, setTrips] = useState<number>(18);

  const calculateCO2 = (distance: number) => {
    return (distance * 0.12).toFixed(1); // 120g CO2 saved per km
  };

  const calculateEquivalentTrees = (distance: number) => {
    return (distance * 0.12 / 6).toFixed(1); // 1 tree absorbs ~6kg CO2/year
  };

  const handleRedeem = (itemTitle: string, costPoints: number, code: string) => {
    if (points < costPoints) {
      alert('Rất tiếc! Bạn không đủ điểm Xanh để thực hiện quy đổi này. Hãy di chuyển thêm cùng Xanh SM nhé!');
      return;
    }
    setPoints(points - costPoints);
    setRedeemedVouchers([...redeemedVouchers, itemTitle]);
    setLastRedeemed(code);
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
    }, 4000);
  };

  return (
    <div id="campaign-interactions" className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl"></div>

      {type === 'footprint' ? (
        <div id="footprint-campaign-box" className="space-y-8">
          {/* Top Info */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div className="flex items-center gap-3">
              <span className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                <Leaf className="w-6 h-6 animate-pulse" />
              </span>
              <div>
                <h4 className="font-display font-bold text-lg text-white">Máy Định Lượng Phát Thải & Điểm Xanh</h4>
                <p className="text-xs text-slate-400">Kéo thanh trượt quãng đường bạn đã di chuyển để tính toán</p>
              </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 px-4 py-3 rounded-2xl flex items-center gap-3">
              <div>
                <span className="block text-[9px] text-slate-400 font-mono uppercase">Điểm Xanh của bạn</span>
                <span className="text-lg font-mono font-black text-emerald-400">{points} điểm</span>
              </div>
              <span className="text-xs text-slate-500">|</span>
              <button
                onClick={() => setPoints(points + 500)}
                className="text-[10px] bg-emerald-500 text-slate-950 font-bold px-2 py-1 rounded hover:bg-emerald-400 transition-colors"
              >
                + Thêm Điểm Demo
              </button>
            </div>
          </div>

          {/* Interactive Calculator */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Tổng quãng đường di chuyển xanh:</span>
                <span className="text-cyan-400 font-mono font-bold text-sm">{km} km</span>
              </div>
              <input
                type="range"
                min="5"
                max="1000"
                step="5"
                value={km}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setKm(val);
                  // Dynamic scoring for points
                  setPoints(val * 10);
                }}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>5 km</span>
                <span>500 km</span>
                <span>1000 km</span>
              </div>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-center">
                <span className="block text-[10px] text-slate-400 font-mono uppercase">Lượng CO₂ Giảm Thiểu</span>
                <span className="block text-2xl font-mono font-black text-emerald-400 mt-1">
                  {calculateCO2(km)} kg
                </span>
                <span className="text-[10px] text-slate-500">so với xe chạy xăng</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-center">
                <span className="block text-[10px] text-slate-400 font-mono uppercase">Tương Đương Trồng</span>
                <span className="block text-2xl font-mono font-black text-cyan-400 mt-1">
                  {calculateEquivalentTrees(km)} cây xanh
                </span>
                <span className="text-[10px] text-slate-500">hấp thụ trong một năm</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-center">
                <span className="block text-[10px] text-slate-400 font-mono uppercase">Tích Lũy Điểm Xanh</span>
                <span className="block text-2xl font-mono font-black text-yellow-400 mt-1">
                  {km * 10} điểm
                </span>
                <span className="text-[10px] text-slate-500">quy đổi quà trực tiếp</span>
              </div>
            </div>
          </div>

          {/* Redemption Center */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h5 className="font-display font-bold text-sm text-white flex items-center gap-1.5">
                <Gift className="w-4 h-4 text-emerald-400" /> Đổi Thưởng Điểm Xanh (Redeem Rewards)
              </h5>
              <span className="text-xs text-slate-400 font-mono">Click đổi ưu đãi tức thì</span>
            </div>

            {/* Confetti Celebration */}
            {showConfetti && (
              <div className="bg-cyan-500/10 border border-cyan-500/20 p-4 rounded-xl text-center space-y-2 animate-in zoom-in-95 duration-300">
                <Sparkles className="w-8 h-8 text-yellow-400 animate-bounce mx-auto" />
                <h6 className="font-display font-bold text-xs text-cyan-400">QUY ĐỔI THÀNH CÔNG!</h6>
                <p className="text-xs text-slate-300">
                  Mã Voucher của bạn: <span className="font-mono bg-slate-900 border border-slate-800 px-2.5 py-1 text-yellow-400 rounded-md font-bold select-all">{lastRedeemed}</span>
                </p>
                <span className="block text-[9px] text-slate-500">Mã ưu đãi đã được lưu trực tiếp vào ví Xanh SM App của bạn.</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center font-mono font-bold text-emerald-400 text-sm">
                    -20K
                  </div>
                  <div>
                    <h6 className="text-xs font-bold text-white">Voucher Taxi 20K</h6>
                    <span className="text-[10px] text-slate-400 font-mono">Giá đổi: 500 điểm Xanh</span>
                  </div>
                </div>
                <button
                  disabled={points < 500}
                  onClick={() => handleRedeem('Voucher Taxi 20K', 500, 'XANH-TAXI-20K')}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-[10px] transition-colors disabled:opacity-30 disabled:hover:bg-emerald-500"
                >
                  Quy Đổi
                </button>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center font-mono font-bold text-cyan-400 text-sm">
                    -10K
                  </div>
                  <div>
                    <h6 className="text-xs font-bold text-white">Voucher Bike 10K</h6>
                    <span className="text-[10px] text-slate-400 font-mono">Giá đổi: 250 điểm Xanh</span>
                  </div>
                </div>
                <button
                  disabled={points < 250}
                  onClick={() => handleRedeem('Voucher Bike 10K', 250, 'XANH-BIKE-10K')}
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-[10px] transition-colors disabled:opacity-30 disabled:hover:bg-cyan-500"
                >
                  Quy Đổi
                </button>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 text-lg">
                    🌲
                  </div>
                  <div>
                    <h6 className="text-xs font-bold text-white">Góp 1 cây rừng phòng hộ</h6>
                    <span className="text-[10px] text-slate-400 font-mono">Giá đổi: 1000 điểm Xanh</span>
                  </div>
                </div>
                <button
                  disabled={points < 1000}
                  onClick={() => handleRedeem('Trồng 1 cây rừng', 1000, 'XANH-RUNG-CUC-PHUONG')}
                  className="bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-[10px] transition-colors disabled:opacity-30 disabled:hover:bg-yellow-500"
                >
                  Đóng Góp
                </button>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 text-lg">
                    🥤
                  </div>
                  <div>
                    <h6 className="text-xs font-bold text-white">Ly tre Eco thương hiệu</h6>
                    <span className="text-[10px] text-slate-400 font-mono">Giá đổi: 1500 điểm Xanh</span>
                  </div>
                </div>
                <button
                  disabled={points < 1500}
                  onClick={() => handleRedeem('Ly tre Eco', 1500, 'XANH-LY-TRE-ECO')}
                  className="bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-[10px] transition-colors disabled:opacity-30 disabled:hover:bg-rose-500"
                >
                  Quy Đổi
                </button>
              </div>
            </div>
          </div>

          {/* Leaderboard View */}
          <div className="space-y-3">
            <h5 className="font-display font-bold text-sm text-white flex items-center gap-1.5">
              <Award className="w-4 h-4 text-cyan-400 animate-pulse" /> Bảng Xếp Hạng "Đại Sứ Xanh" Tháng 7/2026
            </h5>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-inner">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-950 text-[10px] font-mono text-slate-400 border-b border-slate-850">
                    <th className="py-3 px-4 text-center">HẠNG</th>
                    <th className="py-3 px-4">HỌ VÀ TÊN</th>
                    <th className="py-3 px-4 text-right">LƯỢNG CO₂ CẮT GIẢM</th>
                    <th className="py-3 px-4 text-right">SỐ CHUYẾN ĐI</th>
                    <th className="py-3 px-4 text-right">ĐIỂM XANH TÍCH LŨY</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850">
                  {mockLeaderboard.map((item) => (
                    <tr key={item.rank} className="text-xs text-slate-300 hover:bg-slate-800/50">
                      <td className="py-3 px-4 text-center">
                        <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full font-bold font-mono text-[10px] ${
                          item.rank === 1 ? 'bg-yellow-400/20 text-yellow-400' :
                          item.rank === 2 ? 'bg-slate-300/20 text-slate-300' :
                          item.rank === 3 ? 'bg-amber-600/20 text-amber-500' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {item.rank}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-200">{item.name}</td>
                      <td className="py-3 px-4 text-right font-mono text-emerald-400 font-bold">{item.co2Reduced}</td>
                      <td className="py-3 px-4 text-right font-mono">{item.trips}</td>
                      <td className="py-3 px-4 text-right font-mono text-yellow-500 font-bold">{item.points.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div id="ridesave-campaign-box" className="space-y-6">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
            <span className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Flame className="w-6 h-6 text-orange-400 animate-bounce" />
            </span>
            <div>
              <h4 className="font-display font-bold text-lg text-white">Thống Kê Tiến Trình Thành Viên Tháng 7/2026</h4>
              <p className="text-xs text-slate-400">Ghi nhận chuyến đi tích điểm của bạn để thăng hạng đặc quyền</p>
            </div>
          </div>

          {/* Trip counter simulator */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1 bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col items-center text-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block mb-1">
                  Hạng Hiện Tại
                </span>
                <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-yellow-400/10 text-yellow-400 border border-yellow-400/20 mb-3">
                  🥇 HẠNG VÀNG
                </span>
                <div className="text-5xl font-mono font-black text-slate-100">{trips}</div>
                <span className="text-xs text-slate-400 mt-1 block">chuyến đi hoàn thành</span>
              </div>

              <div className="w-full space-y-2 mt-6">
                <div className="flex gap-2">
                  <button
                    onClick={() => setTrips(Math.max(1, trips - 1))}
                    className="flex-1 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs py-1.5 rounded font-mono"
                  >
                    - 1 Chuyến
                  </button>
                  <button
                    onClick={() => setTrips(Math.min(50, trips + 1))}
                    className="flex-1 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs py-1.5 rounded font-mono"
                  >
                    + 1 Chuyến
                  </button>
                </div>
                <span className="text-[9px] text-slate-500 italic block">Mô phỏng nâng hạ số chuyến di chuyển</span>
              </div>
            </div>

            <div className="md:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-6">
              {/* Progress bar */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Tiến trình thăng hạng Bạch Kim (Platinum):</span>
                  <span className="text-yellow-400 font-bold font-mono">
                    {trips}/31 chuyến ({Math.min(100, Math.round((trips / 31) * 100))}% )
                  </span>
                </div>
                <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800 p-0.5">
                  <div
                    className="bg-gradient-to-r from-yellow-400 to-amber-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (trips / 31) * 100)}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-slate-400">
                  {trips < 31 ? (
                    <span>Bạn chỉ cần thêm <b>{31 - trips} chuyến</b> xe điện nữa để trở thành Hội viên Bạch Kim siêu VIP!</span>
                  ) : (
                    <span className="text-emerald-400 font-bold">🎉 Chúc mừng! Bạn đã xuất sắc duy trì thứ hạng BẠCH KIM tối thượng.</span>
                  )}
                </p>
              </div>

              {/* Status Tiers Grid */}
              <div className="space-y-3">
                <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest">Đặc Quyền Từng Hạng Thẻ</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className={`p-3 rounded-xl border transition-all ${
                    trips <= 5 ? 'bg-amber-800/10 border-amber-600/30' : 'bg-slate-950/40 border-slate-850 opacity-50'
                  }`}>
                    <span className="block text-xs font-bold text-amber-500">ĐỒNG (1-5 Chuyến)</span>
                    <ul className="text-[9px] text-slate-400 list-disc list-inside mt-2 space-y-1">
                      <li>Tích lũy điểm Xanh cơ bản</li>
                      <li>Khử trùng mũ bảo hiểm</li>
                    </ul>
                  </div>

                  <div className={`p-3 rounded-xl border transition-all ${
                    trips > 5 && trips <= 15 ? 'bg-slate-300/10 border-slate-300/30' : 'bg-slate-950/40 border-slate-850 opacity-50'
                  }`}>
                    <span className="block text-xs font-bold text-slate-300">BẠC (6-15 Chuyến)</span>
                    <ul className="text-[9px] text-slate-400 list-disc list-inside mt-2 space-y-1">
                      <li><b>Giảm 5%</b> cước phí mọi chuyến</li>
                      <li>Ưu tiên ghép tài xế 15%</li>
                    </ul>
                  </div>

                  <div className={`p-3 rounded-xl border transition-all ${
                    trips > 15 && trips <= 30 ? 'bg-yellow-500/10 border-yellow-400/30' : 'bg-slate-950/40 border-slate-850 opacity-50'
                  }`}>
                    <span className="block text-xs font-bold text-yellow-400">VÀNG (16-30 Chuyến)</span>
                    <ul className="text-[9px] text-slate-400 list-disc list-inside mt-2 space-y-1">
                      <li><b>Giảm 10%</b> cước phí mọi chuyến</li>
                      <li><b>Miễn phí 2 chuyến Airport</b></li>
                      <li>Tặng quà Eco dịp sinh nhật</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

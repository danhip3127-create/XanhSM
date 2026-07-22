import React, { useState, useEffect } from 'react';
import { 
  Shield, Sparkles, Smartphone, MapPin, Zap, RefreshCw, Eye, CheckCircle, 
  Navigation, Bell, Calendar, Clock, ChevronRight, Send, MessageSquare,
  CloudRain, Sun, CloudLightning, AlertTriangle, Cloud, ShieldAlert, Check
} from 'lucide-react';

export default function UpcomingSimulator({ type }: { type: 'pooling' | 'togo' | 'ai-scheduler' | 'weather' }) {
  // Weather Simulator states
  const [weatherScenario, setWeatherScenario] = useState<'upcoming-rain' | 'current-rain' | 'destination-rain'>('upcoming-rain');

  // AI Scheduler states
  interface DynamicScheduleItem {
    id: number;
    title: string;
    time: string;
    startTime: string;
    durationMin: number;
    vehicle: string;
    price: string;
    color: string;
    iconName: 'calendar' | 'navigation' | 'messagesquare' | 'sparkles' | 'mapPin';
  }

  const [schedulerStep, setSchedulerStep] = useState<'input' | 'thinking' | 'result'>('input');
  const [inputText, setInputText] = useState('Hãy xếp lịch giúp tôi đi học, gặp bạn, họp nhóm và về nhà trước 19 giờ.');
  const [activeNotification, setActiveNotification] = useState<string | null>(null);
  const [notificationTimer, setNotificationTimer] = useState<any>(null);
  const [scheduleItems, setScheduleItems] = useState<DynamicScheduleItem[]>([]);

  const parseInputToSchedule = (text: string): DynamicScheduleItem[] => {
    if (!text || text.trim() === '') return [];

    let cleanedText = text
      .replace(/^(hãy|vui lòng|lập|xếp|giúp|tôi|lên|kế|hoạch|xếp|lịch|lịch trình|cho|tôi|giúp tôi|hãy xếp lịch giúp tôi)\s*/gi, '')
      .trim();

    // Tách các hoạt động bằng các dấu ngắt câu hoặc từ nối tiếng Việt
    const parts = cleanedText.split(/(?:,|\.|;|và|rồi\s+sau\s+đó|sau\s+đó|tiếp\s+theo|tiếp\s+tục|then|afterwards)/gi);
    
    const rawItems = parts
      .map(p => p.trim())
      .filter(p => p.length > 2);

    const parsedItems: DynamicScheduleItem[] = [];
    const defaultTimes = ['08:00', '12:00', '14:30', '17:00', '19:30', '21:00'];

    rawItems.forEach((raw, index) => {
      let title = raw;
      let timeStr = '';
      
      const timeRegexes = [
        /(\d{1,2})\s*:\s*(\d{2})/i, // 15:30
        /(\d{1,2})\s*h\s*(\d{2})?/i, // 15h hoặc 15h30
        /(\d{1,2})\s*giờ\s*(\d{2})?/i, // 15 giờ hoặc 15 giờ 30
      ];

      let hour = 8 + index * 2;
      let minute = 0;
      let foundTime = false;

      for (const regex of timeRegexes) {
        const match = title.match(regex);
        if (match) {
          hour = parseInt(match[1], 10);
          if (match[2]) {
            minute = parseInt(match[2], 10);
          }
          foundTime = true;
          title = title.replace(regex, '').trim();
          break;
        }
      }

      title = title
        .replace(/^(lúc|vào|tầm|khoảng|trước|đến|ở|tại)\s*/gi, '')
        .replace(/\s*(lúc|vào|tầm|khoảng|trước|đến|ở|tại)\s*$/gi, '')
        .trim();

      if (title) {
        title = title.charAt(0).toUpperCase() + title.slice(1);
      } else {
        title = `Hoạt động ${index + 1}`;
      }

      const pad = (n: number) => (n < 10 ? '0' + n : n);
      if (!foundTime) {
        timeStr = defaultTimes[index] || `${pad(hour % 24)}:00`;
      } else {
        timeStr = `${pad(hour % 24)}:${pad(minute % 60)}`;
      }

      // Giờ xuất phát cách giờ hoạt động 25-40 phút
      let departHour = hour;
      let departMin = minute - 25;
      if (departMin < 0) {
        departHour = (departHour - 1 + 24) % 24;
        departMin = 60 + departMin;
      }
      const startTimeStr = `${pad(departHour % 24)}:${pad(departMin % 60)}`;
      const durationMin = 15 + (index * 5) % 20;

      let vehicle = 'Xanh SM Taxi (VF 5)';
      let price = '45.000đ';
      let color = '#00B1A7';
      let iconName: 'calendar' | 'navigation' | 'messagesquare' | 'sparkles' | 'mapPin' = 'calendar';

      const lowerTitle = title.toLowerCase();

      if (lowerTitle.includes('học') || lowerTitle.includes('trường') || lowerTitle.includes('lớp') || lowerTitle.includes('thư viện')) {
        vehicle = 'Xanh Bike (Feliz S)';
        price = '22.000đ';
        color = '#00B1A7';
        iconName = 'calendar';
      } else if (lowerTitle.includes('bạn') || lowerTitle.includes('ăn') || lowerTitle.includes('uống') || lowerTitle.includes('trưa') || lowerTitle.includes('tối') || lowerTitle.includes('cafe') || lowerTitle.includes('cà phê') || lowerTitle.includes('nhậu')) {
        vehicle = 'Xanh SM Taxi (VF 5)';
        price = '42.000đ';
        color = '#00D4C8';
        iconName = 'messagesquare';
      } else if (lowerTitle.includes('họp') || lowerTitle.includes('làm') || lowerTitle.includes('đối tác') || lowerTitle.includes('công tác') || lowerTitle.includes('văn phòng') || lowerTitle.includes('công ty')) {
        vehicle = 'Xanh SM Car (VF e34)';
        price = '58.000đ';
        color = '#005F56';
        iconName = 'sparkles';
      } else if (lowerTitle.includes('nhà') || lowerTitle.includes('về') || lowerTitle.includes('trở về') || lowerTitle.includes('home')) {
        vehicle = 'Xanh Bike (Evo200)';
        price = '18.000đ';
        color = '#F59E0B';
        iconName = 'mapPin';
      } else if (lowerTitle.includes('sân bay') || lowerTitle.includes('bay') || lowerTitle.includes('du lịch') || lowerTitle.includes('khách sạn') || lowerTitle.includes('phi trường')) {
        vehicle = 'Xanh SM Luxury (VF 8)';
        price = '165.000đ';
        color = '#6366F1';
        iconName = 'navigation';
      } else if (lowerTitle.includes('siêu thị') || lowerTitle.includes('mua') || lowerTitle.includes('chợ') || lowerTitle.includes('sắm') || lowerTitle.includes('con') || lowerTitle.includes('đón')) {
        vehicle = 'Green Car (VF 5)';
        price = '32.000đ';
        color = '#EF4444';
        iconName = 'navigation';
      } else {
        const cycle = index % 3;
        if (cycle === 0) {
          vehicle = 'Xanh Bike (Feliz S)';
          price = '25.000đ';
          color = '#00B1A7';
          iconName = 'calendar';
        } else if (cycle === 1) {
          vehicle = 'Xanh SM Taxi (VF 3)';
          price = '38.000đ';
          color = '#00D4C8';
          iconName = 'navigation';
        } else {
          vehicle = 'Xanh SM Car (VF 5)';
          price = '48.000đ';
          color = '#005F56';
          iconName = 'sparkles';
        }
      }

      parsedItems.push({
        id: index + 1,
        title,
        time: timeStr,
        startTime: startTimeStr,
        durationMin,
        vehicle,
        price,
        color,
        iconName
      });
    });

    if (parsedItems.length === 0) {
      return [
        { id: 1, title: 'Đi học', time: '08:00', startTime: '07:35', durationMin: 25, vehicle: 'Xanh Bike (Feliz S)', price: '22.000đ', color: '#00B1A7', iconName: 'calendar' },
        { id: 2, title: 'Ăn trưa cùng bạn', time: '12:00', startTime: '11:45', durationMin: 15, vehicle: 'Xanh SM Taxi (VF 5)', price: '45.000đ', color: '#00D4C8', iconName: 'messagesquare' },
        { id: 3, title: 'Họp nhóm học thuật', time: '14:00', startTime: '13:40', durationMin: 20, vehicle: 'Xanh SM Car (VF e34)', price: '55.000đ', color: '#005F56', iconName: 'sparkles' },
        { id: 4, title: 'Trở về nhà', time: '18:00', startTime: '17:45', durationMin: 15, vehicle: 'Xanh Bike (Evo200)', price: '25.000đ', color: '#F59E0B', iconName: 'mapPin' }
      ];
    }

    return parsedItems;
  };

  const startAiSchedulerAnalysis = () => {
    setSchedulerStep('thinking');
    const items = parseInputToSchedule(inputText);
    setScheduleItems(items);
    setTimeout(() => {
      setSchedulerStep('result');
    }, 2000);
  };

  const renderScheduleIcon = (iconName: string, color: string) => {
    switch (iconName) {
      case 'calendar': return <Calendar className="w-4 h-4" style={{ color }} />;
      case 'navigation': return <Navigation className="w-4 h-4" style={{ color }} />;
      case 'messagesquare': return <MessageSquare className="w-4 h-4" style={{ color }} />;
      case 'sparkles': return <Sparkles className="w-4 h-4" style={{ color }} />;
      case 'mapPin': return <MapPin className="w-4 h-4" style={{ color }} />;
      default: return <Calendar className="w-4 h-4" style={{ color }} />;
    }
  };

  const triggerNotification = (text: string) => {
    setActiveNotification(text);
    if (notificationTimer) clearTimeout(notificationTimer);
    const timer = setTimeout(() => {
      setActiveNotification(null);
    }, 7000);
    setNotificationTimer(timer);
  };

  // Pooling simulation states
  const [poolingStep, setPoolingStep] = useState<number>(0);
  const [passengerA, setPassengerA] = useState('Vinhomes Central Park');
  const [passengerB, setPassengerB] = useState('Thảo Điền Pearl');
  const [destination, setDestination] = useState('Nhà Thờ Đức Bà, Quận 1');
  const [savingsA, setSavingsA] = useState({ old: 125000, pooled: 68000, co2: 350 });
  const [savingsB, setSavingsB] = useState({ old: 95000, pooled: 52000, co2: 250 });

  // To-Go simulation states
  const [unlocked, setUnlocked] = useState(false);
  const [nfcScanning, setNfcScanning] = useState(false);
  const [battery, setBattery] = useState(88);
  const [acTemp, setAcTemp] = useState(22);

  const startPoolingAnalysis = () => {
    setPoolingStep(1); // scanning
    setTimeout(() => {
      setPoolingStep(2); // completed results
    }, 2500);
  };

  const resetPooling = () => {
    setPoolingStep(0);
  };

  const startNfcUnlock = () => {
    if (unlocked) {
      setUnlocked(false);
      return;
    }
    setNfcScanning(true);
    setTimeout(() => {
      setNfcScanning(false);
      setUnlocked(true);
    }, 1800);
  };

  return (
    <div id="upcoming-tech-simulator" className="bg-white border border-[#00B1A7]/20 rounded-3xl p-6 sm:p-8 max-w-3xl mx-auto shadow-[0_8px_30px_rgba(0,177,167,0.12)] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#00B1A7]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#00B1A7]/5 rounded-full blur-3xl"></div>

      {activeNotification && (
        <div className="absolute top-4 left-4 right-4 z-50 bg-white border border-[#00B1A7]/30 p-4 rounded-2xl shadow-xl flex gap-3 animate-in slide-in-from-top duration-300">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#00B1A7] to-[#00D4C8] flex items-center justify-center shrink-0 text-white shadow-md shadow-[#00B1A7]/20">
            <Bell className="w-4 h-4 animate-bounce" />
          </div>
          <div className="space-y-1 text-left flex-1">
            <div className="flex justify-between items-center">
              <span className="font-sans font-extrabold text-[11px] text-[#005F56]">Xanh SM AI Assistant</span>
              <span className="font-mono text-[9px] text-[#8D9FA7]">bây giờ</span>
            </div>
            <p className="text-[10px] text-slate-600 font-medium leading-relaxed">{activeNotification}</p>
          </div>
        </div>
      )}

      {type === 'ai-scheduler' ? (
        <div id="ai-scheduler-simulator-section" className="space-y-6 relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="p-2.5 rounded-xl bg-[#E6F7F6] text-[#00B1A7]">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </span>
            <div className="text-left">
              <h4 className="font-sans font-extrabold text-lg text-[#005F56]">Trợ Lý AI Xếp Lịch & Thông Báo Hành Trình</h4>
              <p className="text-xs text-[#8D9FA7]">Trải nghiệm đặt lịch trình bằng AI và nhận thông báo nhắc nhở thông minh</p>
            </div>
          </div>

          {schedulerStep === 'input' && (
            <div className="space-y-4 animate-in fade-in duration-300 text-left">
              <div className="bg-[#F8FBFB] border border-[#00B1A7]/10 p-5 rounded-2xl space-y-4">
                <label className="block text-[11px] font-sans font-bold uppercase text-[#00B1A7] tracking-wider">
                  Nhập kế hoạch di chuyển trong ngày của bạn
                </label>
                <div className="relative">
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="w-full h-24 bg-white border border-[#E6F7F6] focus:border-[#00B1A7] rounded-xl p-3 text-sm text-[#005F56] placeholder-[#8D9FA7] focus:outline-none focus:ring-2 focus:ring-[#00B1A7]/20 resize-none font-sans leading-relaxed shadow-sm transition-all"
                    placeholder="Ví dụ: Hãy xếp lịch giúp tôi đi học lúc 8h, gặp bạn lúc 12h, họp nhóm lúc 14h và về nhà..."
                  />
                  <button
                    onClick={startAiSchedulerAnalysis}
                    className="absolute bottom-3 right-3 p-2 rounded-lg bg-[#00B1A7] hover:bg-[#009A92] text-white transition-colors cursor-pointer shadow-md shadow-[#00B1A7]/20"
                    title="Gửi yêu cầu"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] text-[#8D9FA7] font-medium block">Ý tưởng gợi ý (Chọn nhanh):</span>
                  <div className="flex flex-col gap-2">
                    {[
                      'Hãy xếp lịch giúp tôi đi học, gặp bạn, họp nhóm và về nhà trước 19 giờ.',
                      'Lập kế hoạch đi công tác: bay lúc 9h, ăn trưa với đối tác lúc 13h, họp lúc 15h.',
                      'Xếp lịch chiều nay: đón con học thêm lúc 17h, đi siêu thị mua sắm, trở về nhà trước 19h.'
                    ].map((preset, idx) => (
                      <button
                        key={idx}
                        onClick={() => setInputText(preset)}
                        className="bg-white border border-[#E6F7F6] hover:border-[#00B1A7]/40 px-3 py-2 rounded-lg text-xs text-[#4A5568] hover:text-[#005F56] font-medium text-left transition-colors cursor-pointer block max-w-full truncate shadow-sm"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={startAiSchedulerAnalysis}
                className="w-full bg-gradient-to-r from-[#00B1A7] to-[#00D4C8] hover:from-[#009A92] hover:to-[#00B1A7] text-white font-bold py-3.5 rounded-xl text-sm transition-all shadow-lg shadow-[#00B1A7]/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" /> Kích Hoạt AI Lập Lịch Trình & Nhắc Nhở
              </button>
            </div>
          )}

          {schedulerStep === 'thinking' && (
            <div className="py-12 flex flex-col items-center justify-center text-center animate-in fade-in duration-300">
              <RefreshCw className="w-12 h-12 text-[#00B1A7] animate-spin mb-4" />
              <h5 className="font-sans font-extrabold text-[#005F56] text-lg">AI Đang Phân Tích Lộ Trình & Sắp Xếp Lịch...</h5>
              <p className="text-sm text-[#8D9FA7] max-w-md mt-2 font-medium leading-relaxed">
                Đang tính toán khoảng cách các điểm, tối ưu thứ tự di chuyển, phân tích mật độ giao thông và thiết lập thông báo nhắc nhở...
              </p>
              <div className="w-64 bg-[#E6F7F6] h-1.5 rounded-full overflow-hidden mt-6">
                <div className="bg-gradient-to-r from-[#00B1A7] to-[#00D4C8] h-full w-2/3 animate-pulse"></div>
              </div>
            </div>
          )}

          {schedulerStep === 'result' && (
            <div className="space-y-6 animate-in zoom-in-95 duration-300 text-left">
              {/* Success Header */}
              <div className="bg-[#E6F7F6] border border-[#00B1A7]/20 p-4 rounded-2xl flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#00B1A7] shrink-0" />
                  <span className="text-xs sm:text-sm font-extrabold text-[#005F56]">Đã thiết lập kế hoạch hành trình thành công!</span>
                </div>
                <div className="bg-white border border-[#00B1A7]/20 px-3 py-1 rounded-full shrink-0 shadow-sm">
                  <span className="font-mono text-[10px] sm:text-xs font-bold text-[#00B1A7]">Trợ lý AI sẵn sàng</span>
                </div>
              </div>

              {/* Grid Layout */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Left Column: Scheduled Timeline */}
                <div className="md:col-span-7 space-y-4">
                  <h5 className="font-sans font-bold text-xs text-[#00B1A7] uppercase tracking-widest flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" /> Lộ trình di chuyển tối ưu hóa bởi AI
                  </h5>

                  <div className="bg-white border border-[#E6F7F6] shadow-sm rounded-2xl p-4 sm:p-5 space-y-5 relative">
                    <div className="absolute left-6 top-6 bottom-6 w-[1.5px] bg-[#E6F7F6] border-dashed"></div>

                    {scheduleItems.map((item) => (
                      <div key={item.id} className="flex gap-4 items-start relative z-10">
                        <div 
                          className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm"
                          style={{ backgroundColor: item.color, boxShadow: `0 2px 4px ${item.color}40` }}
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-extrabold text-[#005F56]">{item.title}</span>
                            <span 
                              className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md"
                              style={{ color: item.color, backgroundColor: `${item.color}15` }}
                            >
                              {item.time}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#8D9FA7]">
                            <span className="flex items-center gap-1 font-medium">
                              <Clock className="w-3.5 h-3.5" style={{ color: item.color }} /> Xuất phát: {item.startTime}
                            </span>
                            <span>•</span>
                            <span className="font-medium">Di chuyển: {item.durationMin} phút</span>
                          </div>
                          <div className="flex items-center justify-between pt-2 mt-1 border-t border-[#F0F5F5]">
                            <span className="text-[10px] text-[#4A5568] bg-[#F8FBFB] px-2 py-1 rounded-md font-bold">Gợi ý: {item.vehicle}</span>
                            <span className="text-[11px] font-mono font-bold" style={{ color: item.color }}>Giá: ~{item.price}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Simulated Push Notification Triggers */}
                <div className="md:col-span-5 space-y-4">
                  <h5 className="font-sans font-bold text-xs text-[#00B1A7] uppercase tracking-widest flex items-center gap-1.5">
                    <Bell className="w-4 h-4" /> Mô phỏng thông báo đẩy
                  </h5>
                  
                  <div className="bg-[#F8FBFB] border border-[#E6F7F6] p-4 rounded-2xl space-y-3.5">
                    <p className="text-xs text-[#4A5568] font-medium leading-relaxed">
                      Click vào các tình huống bên dưới để giả lập cách AI chủ động gửi thông báo nhắc lịch và ứng biến thông minh theo thời gian thực:
                    </p>

                    <div className="flex flex-col gap-2.5 pt-1">
                      {scheduleItems.slice(0, 4).map((item, idx) => {
                        let text = '';
                        let heading = '';
                        let desc = '';

                        if (idx === 0) {
                          heading = '⏰ Nhắc lịch khởi hành';
                          text = `Bạn nên xuất phát lúc ${item.startTime} để đến "${item.title}" đúng giờ lúc ${item.time}. Thời gian di chuyển dự kiến là ${item.durationMin} phút. Xanh SM sẽ nhắc bạn đặt xe trước 10 phút.`;
                          desc = `AI nhắc bạn đặt xe trước khi đi để đến "${item.title}" chuẩn giờ nhất.`;
                        } else if (idx === 1) {
                          heading = '⚠️ Cảnh báo kẹt xe bất ngờ';
                          text = `Tuyến đường đến "${item.title}" đang đông hơn bình thường. Bạn nên xuất phát sớm hơn 15 phút so với giờ dự kiến để không bị trễ hẹn lúc ${item.time}.`;
                          desc = `Hệ thống phát hiện kẹt xe và tự động đề xuất dịch vụ di chuyển nhanh.`;
                        } else if (idx === 2) {
                          heading = '🚗 Trạng thái đón trả khách';
                          text = `Tài xế Nguyễn Tiến Đạt đang lái xe ô tô điện di chuyển đến điểm đón của bạn (dự kiến tới sau 3 phút) để đưa bạn tới "${item.title}". Hãy chuẩn bị ra điểm hẹn nhé.`;
                          desc = `Thông báo tiến độ di chuyển của xe đưa đón tận cửa.`;
                        } else {
                          heading = '💼 Tránh quên hành lý';
                          text = `Nhắc nhở kiểm tra hành lý: Xe sắp đến điểm dừng "${item.title}". Bạn nhớ kiểm tra kỹ tư trang cá nhân, điện thoại, bóp ví trước khi bước xuống xe nhé.`;
                          desc = `Cảnh báo bằng thông báo đẩy chống quên đồ khi hành trình kết thúc.`;
                        }

                        return (
                          <button
                            key={item.id}
                            onClick={() => triggerNotification(text)}
                            className="bg-white hover:bg-[#F0F5F5] border border-[#E6F7F6] p-3 rounded-xl text-left transition-all group cursor-pointer shadow-sm"
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-xs font-bold text-[#005F56] group-hover:text-[#00B1A7] transition-colors">{heading}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-[#8D9FA7] group-hover:translate-x-0.5 group-hover:text-[#00B1A7] transition-all" />
                            </div>
                            <p className="text-[10px] text-[#4A5568] font-medium line-clamp-2 leading-relaxed">
                              {desc}
                            </p>
                          </button>
                        );
                      })}

                      {/* Fallback extra default notifications if schedule is too short */}
                      {scheduleItems.length < 2 && (
                        <>
                          <button
                            onClick={() => triggerNotification('Tuyến đường di chuyển tiếp theo của bạn đang đông hơn bình thường. Bạn nên xuất phát sớm hơn 15 phút.')}
                            className="bg-white hover:bg-[#F0F5F5] border border-[#E6F7F6] p-3 rounded-xl text-left transition-all group cursor-pointer shadow-sm"
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-xs font-bold text-[#005F56] group-hover:text-amber-500 transition-colors">⚠️ Cảnh báo kẹt xe bất ngờ</span>
                              <ChevronRight className="w-3.5 h-3.5 text-[#8D9FA7] group-hover:translate-x-0.5 group-hover:text-amber-500 transition-all" />
                            </div>
                            <p className="text-[10px] text-[#4A5568] font-medium line-clamp-2 leading-relaxed">
                              Hệ thống phát hiện kẹt xe và đề xuất điều chỉnh giờ đi sớm hơn.
                            </p>
                          </button>
                          <button
                            onClick={() => triggerNotification('Nhắc nhở kiểm tra hành lý: Xe sắp đến nơi. Bạn nhớ kiểm tra kỹ tư trang cá nhân, điện thoại, bóp ví trước khi bước xuống xe nhé.')}
                            className="bg-white hover:bg-[#F0F5F5] border border-[#E6F7F6] p-3 rounded-xl text-left transition-all group cursor-pointer shadow-sm"
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-xs font-bold text-[#005F56] group-hover:text-indigo-500 transition-colors">💼 Tránh quên hành lý</span>
                              <ChevronRight className="w-3.5 h-3.5 text-[#8D9FA7] group-hover:translate-x-0.5 group-hover:text-indigo-500 transition-all" />
                            </div>
                            <p className="text-[10px] text-[#4A5568] font-medium line-clamp-2 leading-relaxed">
                              Cảnh báo bằng thông báo đẩy trước khi xe hoàn tất chuyến đi để chống quên đồ.
                            </p>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  onClick={() => setSchedulerStep('input')}
                  className="flex-1 bg-white hover:bg-[#F0F5F5] border border-[#E6F7F6] text-[#005F56] font-bold py-3.5 rounded-xl text-xs transition-all cursor-pointer shadow-sm"
                >
                  Quay lại Nhập Lịch
                </button>
                <button 
                  onClick={() => triggerNotification('Green AI Xếp Lịch & Thông Báo hiện đã phủ sóng closed beta tại Hà Nội và TP.HCM!')}
                  className="flex-1 bg-gradient-to-r from-[#00B1A7] to-[#00D4C8] text-white font-bold py-3.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#00B1A7]/20 cursor-pointer hover:from-[#009A92] hover:to-[#00B1A7]"
                >
                  <Bell className="w-4 h-4" /> Đăng Ký Trải Nghiệm Closed Beta
                </button>
              </div>
            </div>
          )}
        </div>
      ) : type === 'weather' ? (
        <div id="weather-simulator-section" className="space-y-6 relative z-10 text-left">
          <div className="flex items-center gap-3 mb-6">
            <span className="p-2.5 rounded-xl bg-[#E6F7F6] text-[#00B1A7]">
              <CloudRain className="w-6 h-6 animate-bounce" />
            </span>
            <div className="text-left">
              <h4 className="font-sans font-extrabold text-lg text-[#005F56]">Hệ Thống Mô Phỏng Dự Báo Thời Tiết Đa Điểm</h4>
              <p className="text-xs text-[#8D9FA7]">Cảnh báo thông minh trước khi trời mưa, hỗ trợ bạn lựa chọn lộ trình và phương tiện tối ưu.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Cột 1: Điện thoại smartphone mô phỏng thực tế */}
            <div className="md:col-span-5 flex justify-center">
              <div className="w-[260px] h-[520px] bg-slate-900 border-[6px] border-slate-800 rounded-[38px] p-3 relative shadow-2xl overflow-hidden flex flex-col justify-between text-white font-sans ring-4 ring-[#00B1A7]/10">
                {/* Notch của Smartphone */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-4 bg-slate-800 rounded-b-2xl flex justify-center items-center z-30">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-950"></div>
                  <div className="w-10 h-1 bg-slate-900 rounded-full ml-2"></div>
                </div>

                {/* Thanh trạng thái điện thoại (Status Bar) */}
                <div className="flex justify-between items-center px-4 pt-1.5 pb-2 text-[10px] font-semibold text-slate-300 z-20 shrink-0">
                  <span>09:41</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[8px] font-mono">5G</span>
                    <div className="w-5 h-2.5 border border-slate-400 rounded-sm p-0.5 flex items-center">
                      <div className="w-3 h-full bg-emerald-400 rounded-2xs"></div>
                    </div>
                  </div>
                </div>

                {/* Màn hình điện thoại chính */}
                <div className="flex-1 bg-slate-950 rounded-[28px] overflow-hidden relative flex flex-col justify-between p-3.5 border border-slate-800">
                  
                  {/* Tình huống 1: Mưa vài phút trước khi đi (Thông báo đẩy trên Lockscreen) */}
                  {weatherScenario === 'upcoming-rain' && (
                    <div className="h-full flex flex-col justify-between relative z-10 animate-in fade-in duration-300">
                      {/* Wallpaper Lockscreen background */}
                      <div className="absolute inset-0 bg-gradient-to-b from-sky-950 via-slate-900 to-slate-950 -z-10 opacity-70"></div>
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,177,167,0.15),transparent)] -z-10"></div>
                      
                      {/* Đồng hồ và ngày tháng màn hình khóa */}
                      <div className="text-center pt-4 space-y-0.5">
                        <span className="text-[10px] font-medium text-slate-300">Thứ Ba, 21 tháng 7</span>
                        <h3 className="text-3xl font-light tracking-tight text-white font-sans">09:41</h3>
                      </div>

                      {/* Thông báo đẩy iOS phong cách sang trọng */}
                      <div className="my-auto space-y-3">
                        <div className="bg-white/95 backdrop-blur-md text-slate-900 p-3.5 rounded-2xl shadow-xl border border-white/20 space-y-2 animate-in slide-in-from-bottom duration-500">
                          <div className="flex justify-between items-center border-b border-slate-100 pb-1.5">
                            <div className="flex items-center gap-1.5">
                              <div className="w-4 h-4 rounded bg-[#00B1A7] flex items-center justify-center text-white font-extrabold text-[8px]">
                                X
                              </div>
                              <span className="font-bold text-[10px] text-slate-800 uppercase tracking-wider">XANH SM</span>
                            </div>
                            <span className="text-[9px] text-slate-400 font-medium">bây giờ</span>
                          </div>
                          
                          <div className="space-y-1">
                            <h5 className="font-extrabold text-[11px] text-slate-900 flex items-center gap-1">
                              <AlertTriangle className="w-3.5 h-3.5 text-amber-500 fill-amber-100 shrink-0" />
                              Cảnh Báo Thời Tiết Sớm!
                            </h5>
                            <p className="text-[10px] text-slate-600 leading-normal font-medium">
                              Khu vực của bạn <strong className="text-[#005F56]">sắp có mưa dông</strong> lớn trong 8 phút nữa. Hãy đặt ngay <strong className="text-[#00B1A7]">Green SM Car</strong> để chuyến hành trình không bị gián đoạn và hoàn toàn khô ráo!
                            </p>
                          </div>

                          <div className="pt-1">
                            <button className="w-full bg-[#00B1A7] hover:bg-[#009A92] text-white text-[10px] font-bold py-1.5 rounded-lg transition-colors flex items-center justify-center gap-1">
                              Đặt xe ô tô điện ngay <ChevronRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        
                        <p className="text-[9px] text-center text-slate-400 italic">
                          *Thông báo đẩy tự động xuất hiện vài phút trước khi trời đổ mưa dựa vào Radar thời tiết
                        </p>
                      </div>

                      <div className="text-center pb-2">
                        <span className="text-[10px] text-slate-500 font-light font-mono">Vuốt lên để mở khóa</span>
                      </div>
                    </div>
                  )}

                  {/* Tình huống 2: Vào App khi đang mưa tại chỗ */}
                  {weatherScenario === 'current-rain' && (
                    <div className="h-full flex flex-col justify-between relative z-10 animate-in fade-in duration-300">
                      {/* Giao diện App Xanh SM */}
                      <div className="space-y-3 flex-1 flex flex-col justify-between">
                        
                        {/* Thanh tìm kiếm điểm đến */}
                        <div className="bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl space-y-1.5">
                          <div className="flex items-center gap-2 text-[10px]">
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></div>
                            <span className="text-slate-300 font-bold">Điểm đón:</span>
                            <span className="text-emerald-400 font-bold truncate">Trời đang mưa rào nhẹ 🌧️</span>
                          </div>
                          <div className="h-[1px] bg-slate-800"></div>
                          <div className="flex items-center gap-2 text-[10px]">
                            <MapPin className="w-3.5 h-3.5 text-[#00B1A7] shrink-0" />
                            <span className="text-slate-400">Điểm đến:</span>
                            <span className="text-white font-medium truncate">Đại học Bách Khoa</span>
                          </div>
                        </div>

                        {/* Radar mưa thu nhỏ */}
                        <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-2.5 flex-1 flex flex-col justify-center items-center relative overflow-hidden min-h-[110px]">
                          <div className="absolute inset-0 bg-slate-950/20 z-0"></div>
                          {/* Sóng radar xoay mô phỏng */}
                          <div className="absolute w-24 h-24 rounded-full border border-emerald-500/10 animate-ping z-0"></div>
                          <div className="absolute w-16 h-16 rounded-full border border-emerald-400/20 animate-pulse z-0"></div>
                          
                          <CloudRain className="w-10 h-10 text-emerald-400 animate-bounce relative z-10 mb-1" />
                          <span className="text-[10px] font-bold text-white relative z-10">Lượng mưa: 25 mm/h</span>
                          <span className="text-[9px] text-[#8D9FA7] relative z-10 mt-0.5">Tầm nhìn xa giảm nhẹ</span>
                        </div>

                        {/* Banner Gợi ý Xe điện thông minh */}
                        <div className="bg-gradient-to-r from-emerald-950/40 to-[#00B1A7]/10 border border-[#00B1A7]/30 p-2.5 rounded-xl space-y-1.5">
                          <span className="text-[8px] font-mono font-bold text-[#00B1A7] bg-[#E6F7F6] px-1.5 py-0.5 rounded-md uppercase tracking-wider">AI ĐỀ XUẤT</span>
                          <p className="text-[9.5px] font-bold text-slate-100 leading-normal">
                            Nên chọn xe ô tô để giữ ấm & có mái che. Tài xế Xanh SM chuẩn bị sẵn ô che mưa miễn phí.
                          </p>
                        </div>

                        {/* Danh sách loại xe */}
                        <div className="space-y-1.5">
                          {/* Lựa chọn 1: Ô tô */}
                          <div className="bg-[#00B1A7]/20 border border-[#00B1A7] p-2 rounded-lg flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <span className="text-base">🚗</span>
                              <div>
                                <h6 className="text-[10px] font-bold text-white">Green Car (VF 5)</h6>
                                <p className="text-[8px] text-emerald-400">Có ô che mưa đón tận cửa • Đề xuất</p>
                              </div>
                            </div>
                            <span className="text-[10px] font-mono font-bold text-white">45.000đ</span>
                          </div>

                          {/* Lựa chọn 2: Xe máy */}
                          <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg flex items-center justify-between opacity-70">
                            <div className="flex items-center gap-1.5">
                              <span className="text-base">🏍️</span>
                              <div>
                                <h6 className="text-[10px] font-bold text-slate-300">Green Bike</h6>
                                <p className="text-[8px] text-slate-500">Tặng kèm áo mưa tiện lợi</p>
                              </div>
                            </div>
                            <span className="text-[10px] font-mono font-bold text-slate-300">15.000đ</span>
                          </div>
                        </div>

                      </div>
                    </div>
                  )}

                  {/* Tình huống 3: Mưa tại điểm sắp đến */}
                  {weatherScenario === 'destination-rain' && (
                    <div className="h-full flex flex-col justify-between relative z-10 animate-in fade-in duration-300">
                      <div className="space-y-3 flex-1 flex flex-col justify-between">
                        {/* Header trạng thái chuyến đi */}
                        <div className="bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl space-y-1">
                          <span className="text-[8px] font-mono text-[#00B1A7] font-bold uppercase tracking-wider block">HÀNH TRÌNH ĐANG DIỄN RA</span>
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] text-white font-bold">Tài xế: Nguyễn Văn Nam</span>
                            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/50 px-1.5 py-0.5 rounded">VF e34</span>
                          </div>
                        </div>

                        {/* Bản đồ định vị di chuyển và thông báo điểm đến mưa */}
                        <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-3 flex-grow flex flex-col justify-between relative overflow-hidden">
                          {/* Hình đám mây mưa phía bên phải */}
                          <div className="absolute top-2 right-2 animate-pulse flex flex-col items-end">
                            <CloudRain className="w-8 h-8 text-sky-400" />
                            <span className="text-[7px] font-mono font-black text-sky-400 bg-sky-950/60 px-1 rounded">MƯA RÀO LỚN</span>
                          </div>

                          {/* Xe ô tô định vị */}
                          <div className="my-auto text-center space-y-1.5">
                            <span className="text-2xl animate-bounce inline-block">🚗</span>
                            <div className="space-y-0.5">
                              <p className="text-[10px] text-slate-300 font-medium">Còn 1.5 km nữa tới điểm đến</p>
                              <p className="text-[9px] text-[#8D9FA7]">Thời gian dự kiến: 4 phút</p>
                            </div>
                          </div>

                          {/* Sọc kẻ đường dẫn hành trình */}
                          <div className="w-full h-1 bg-slate-800 rounded relative">
                            <div className="absolute left-0 top-0 h-full bg-[#00B1A7] w-2/3"></div>
                          </div>
                        </div>

                        {/* Cảnh báo từ App cho điểm đến */}
                        <div className="bg-amber-950/30 border border-amber-500/30 p-2.5 rounded-xl space-y-1">
                          <h6 className="text-[10px] font-extrabold text-amber-400 flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5" /> Điểm đến đang mưa!
                          </h6>
                          <p className="text-[9px] text-slate-300 leading-normal font-medium">
                            Khu vực <strong className="text-white">Quận 1</strong> đang bắt đầu mưa lớn. Tài xế đã nhận thông báo và sẽ chuẩn bị ô che sẵn sàng để đón bạn khi xe đỗ cửa.
                          </p>
                        </div>

                        {/* Cam kết của Xanh SM */}
                        <div className="bg-[#E6F7F6]/5 border border-[#00B1A7]/10 p-2 rounded-lg text-center">
                          <p className="text-[8px] text-[#00B1A7] font-bold">
                            🛡️ Luôn chu đáo trong mọi thời tiết cùng Xanh SM
                          </p>
                        </div>

                      </div>
                    </div>
                  )}

                </div>

                {/* Nút Home ảo của điện thoại */}
                <div className="h-4 flex items-center justify-center shrink-0 z-20">
                  <div className="w-20 h-1 bg-slate-500 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Cột 2: Các kịch bản thử nghiệm / điều khiển */}
            <div className="md:col-span-7 space-y-5">
              <h5 className="font-sans font-extrabold text-sm text-[#005F56] uppercase tracking-wider flex items-center gap-1.5">
                <Smartphone className="w-5 h-5 text-[#00B1A7]" /> LỰA CHỌN TÌNH HUỐNG TRỰC QUAN
              </h5>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                Hãy lựa chọn các tình huống dự báo thời tiết khác nhau dưới đây để xem cách hệ thống Xanh SM hiển thị cảnh báo thông minh và các dịch vụ đi kèm trên ứng dụng di động:
              </p>

              <div className="space-y-3 pt-2">
                {/* Tình huống 1 */}
                <button
                  onClick={() => setWeatherScenario('upcoming-rain')}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 block cursor-pointer ${
                    weatherScenario === 'upcoming-rain'
                      ? 'bg-[#E6F7F6] border-[#00B1A7] shadow-md shadow-[#00B1A7]/10 scale-[1.01]'
                      : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs sm:text-sm font-extrabold text-[#005F56] flex items-center gap-2">
                      <span>1. Cảnh báo mưa trước khi xuất phát</span>
                      <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Thông báo đẩy</span>
                    </span>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      weatherScenario === 'upcoming-rain' ? 'border-[#00B1A7] bg-[#00B1A7] text-white' : 'border-slate-300'
                    }`}>
                      {weatherScenario === 'upcoming-rain' && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500 font-light leading-relaxed">
                    Hệ thống phân tích đám mây dông cách bạn 2km và sắp tràn tới sau 8 phút. AI tự động bắn một thông báo đẩy khuyên bạn nên đặt xe có mái che trước khi mưa rơi để giữ sức khoẻ.
                  </p>
                </button>

                {/* Tình huống 2 */}
                <button
                  onClick={() => setWeatherScenario('current-rain')}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 block cursor-pointer ${
                    weatherScenario === 'current-rain'
                      ? 'bg-[#E6F7F6] border-[#00B1A7] shadow-md shadow-[#00B1A7]/10 scale-[1.01]'
                      : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs sm:text-sm font-extrabold text-[#005F56] flex items-center gap-2">
                      <span>2. Giao diện App khi đang mưa tại chỗ</span>
                      <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">Trong ứng dụng</span>
                    </span>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      weatherScenario === 'current-rain' ? 'border-[#00B1A7] bg-[#00B1A7] text-white' : 'border-slate-300'
                    }`}>
                      {weatherScenario === 'current-rain' && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500 font-light leading-relaxed">
                    Khi mở app đặt xe trong khu vực đang mưa rào, radar lượng mưa sẽ hiển thị chính xác lượng mưa thực tế. AI thông minh tự động đề xuất đặt Green Car và đính kèm dịch vụ chuẩn bị sẵn ô che mưa.
                  </p>
                </button>

                {/* Tình huống 3 */}
                <button
                  onClick={() => setWeatherScenario('destination-rain')}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 block cursor-pointer ${
                    weatherScenario === 'destination-rain'
                      ? 'bg-[#E6F7F6] border-[#00B1A7] shadow-md shadow-[#00B1A7]/10 scale-[1.01]'
                      : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs sm:text-sm font-extrabold text-[#005F56] flex items-center gap-2">
                      <span>3. Cảnh báo mưa tại điểm sắp đến</span>
                      <span className="text-[10px] font-bold bg-sky-100 text-sky-700 px-2 py-0.5 rounded-full">Trong chuyến hành trình</span>
                    </span>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      weatherScenario === 'destination-rain' ? 'border-[#00B1A7] bg-[#00B1A7] text-white' : 'border-slate-300'
                    }`}>
                      {weatherScenario === 'destination-rain' && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500 font-light leading-relaxed">
                    Trong khi bạn đang di chuyển êm ái trên xe, hệ thống phát hiện điểm đến chuẩn bị có mưa lớn dông. App sẽ thông báo cho cả bạn và tài xế để chuẩn bị sẵn ô phục vụ chu đáo khi bước xuống xe.
                  </p>
                </button>
              </div>

              <div className="bg-amber-50 border border-amber-200/60 p-4 rounded-2xl text-amber-800 text-[11px] space-y-1">
                <p className="font-extrabold flex items-center gap-1 text-amber-900">
                  <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" /> Cam kết bảo vệ chuyến đi 5 sao:
                </p>
                <p className="font-light text-amber-700 leading-normal">
                  Xanh SM là hãng dịch vụ đầu tiên tiên phong tích hợp Radar Khí Tượng thời gian thực trực tiếp vào hệ thống vận hành. Đội ngũ đại sứ luôn được trang bị ô che mưa khổ lớn và áo mưa cao cấp nhằm bảo vệ khách hàng tuyệt đối khỏi các tác nhân ngoại cảnh xấu.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : type === 'pooling' ? (
        <div id="pooling-simulator-section">
          <div className="flex items-center gap-3 mb-6">
            <span className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Sparkles className="w-6 h-6 animate-spin-slow" />
            </span>
            <div>
              <h4 className="font-display font-bold text-lg text-white">Mô Phỏng Trí Tuệ Nhân Tạo Ghép Tuyến</h4>
              <p className="text-xs text-slate-400">Xem cách thuật toán AI ghép đôi chuyến đi thời gian thực</p>
            </div>
          </div>

          {poolingStep === 0 && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
                  <span className="block text-[10px] font-mono uppercase text-cyan-400 tracking-wider mb-2">Hành Khách A</span>
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                    <span className="text-xs text-slate-200 font-medium">{passengerA}</span>
                  </div>
                  <div className="text-xs text-slate-400 flex justify-between">
                    <span>Giá đi riêng dự kiến:</span>
                    <span className="font-semibold text-slate-200">125.000đ</span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
                  <span className="block text-[10px] font-mono uppercase text-emerald-400 tracking-wider mb-2">Hành Khách B</span>
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-xs text-slate-200 font-medium">{passengerB}</span>
                  </div>
                  <div className="text-xs text-slate-400 flex justify-between">
                    <span>Giá đi riêng dự kiến:</span>
                    <span className="font-semibold text-slate-200">95.000đ</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
                <Navigation className="w-5 h-5 text-cyan-400 shrink-0" />
                <div>
                  <span className="block text-[10px] font-mono uppercase text-slate-400 tracking-wider">Điểm đến chung</span>
                  <p className="text-xs text-slate-200 font-bold">{destination}</p>
                </div>
              </div>

              <button
                onClick={startPoolingAnalysis}
                className="w-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-bold py-3.5 rounded-xl text-sm transition-all shadow-lg shadow-cyan-500/10 flex items-center justify-center gap-2"
              >
                Kích Hoạt AI Ghép Chuyến
              </button>
            </div>
          )}

          {poolingStep === 1 && (
            <div className="py-12 flex flex-col items-center justify-center text-center animate-in fade-in duration-300">
              <RefreshCw className="w-12 h-12 text-cyan-400 animate-spin mb-4" />
              <h5 className="font-display font-semibold text-white">AI Đang Phân Tích Lộ Trình...</h5>
              <p className="text-xs text-slate-400 max-w-sm mt-1">
                Quét điểm đón, tính toán tọa độ giao thông và tối ưu hóa thời gian đón trả...
              </p>
              <div className="w-64 bg-slate-800 h-1 rounded-full overflow-hidden mt-6">
                <div className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full w-2/3 animate-pulse"></div>
              </div>
            </div>
          )}

          {poolingStep === 2 && (
            <div className="space-y-6 animate-in zoom-in-95 duration-300">
              {/* Matching Header */}
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="text-sm font-semibold text-emerald-400">Kết Hợp Thành Công!</span>
                </div>
                <div className="bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
                  <span className="font-mono text-xs font-bold text-cyan-400">Độ trùng khớp AI: 96.8%</span>
                </div>
              </div>

              {/* Map Illustration */}
              <div className="bg-slate-900 border border-slate-800 h-40 rounded-2xl relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#00BAC6_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                {/* Node A */}
                <div className="absolute left-[15%] top-[40%] flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full bg-rose-500/20 border border-rose-500 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white">A</span>
                  </div>
                  <span className="text-[9px] text-slate-400 mt-1">Bến A</span>
                </div>

                {/* Node B */}
                <div className="absolute left-[35%] top-[70%] flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white">B</span>
                  </div>
                  <span className="text-[9px] text-slate-400 mt-1">Bến B</span>
                </div>

                {/* Node Destination */}
                <div className="absolute right-[15%] top-[50%] flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                  </div>
                  <span className="text-[9px] text-cyan-400 font-bold mt-1">Đích Đến</span>
                </div>

                {/* Connecting Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <path d="M 120,64 L 280,112 L 640,80" fill="none" stroke="#00BAC6" strokeWidth="2.5" strokeDasharray="5,5" className="animate-pulse" />
                </svg>

                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-slate-950/90 border border-slate-800 px-3 py-1 rounded-full text-[10px] font-mono text-emerald-400">
                  Lộ trình tối ưu: A → B → Đích | Tổng thời gian tăng thêm: +3.5 phút
                </div>
              </div>

              {/* Savings Dashboard */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-slate-400">Tiết Kiệm Khách A</span>
                    <span className="text-xl font-display font-black text-cyan-400">57.000đ</span>
                    <span className="block text-[10px] text-slate-500">(-45% cước gốc)</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[9px] text-emerald-400 font-bold">🍃 -350g CO2</span>
                    <span className="text-[10px] text-slate-400">Hành trình êm ái</span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-slate-400">Tiết Kiệm Khách B</span>
                    <span className="text-xl font-display font-black text-emerald-400">43.000đ</span>
                    <span className="block text-[10px] text-slate-500">(-45% cước gốc)</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[9px] text-emerald-400 font-bold">🍃 -250g CO2</span>
                    <span className="text-[10px] text-slate-400">Ghép đôi lý tưởng</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={resetPooling}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white font-bold py-3 rounded-xl text-xs transition-all"
                >
                  Mô Phỏng Chuyến Khác
                </button>
                <button className="flex-1 bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/10">
                  <Smartphone className="w-4 h-4" /> Đăng Ký Đón Chờ App
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div id="togo-simulator-section">
          <div className="flex items-center gap-3 mb-6">
            <span className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Smartphone className="w-6 h-6" />
            </span>
            <div>
              <h4 className="font-display font-bold text-lg text-white">Mô Phỏng Mở Khóa Xe Bằng App</h4>
              <p className="text-xs text-slate-400">Trải nghiệm chìa khóa thông minh NFC Keyless bảo mật cao</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Phone Mockup */}
            <div className="bg-slate-900 border-4 border-slate-800 rounded-[32px] p-4 relative shadow-xl w-60 mx-auto aspect-[9/18]">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-4 bg-slate-800 rounded-b-xl flex justify-center items-center">
                <div className="w-2 h-2 rounded-full bg-slate-950"></div>
              </div>

              <div className="h-full flex flex-col justify-between pt-4">
                <div className="text-center">
                  <span className="font-display font-bold text-xs text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                    XANH TO-GO
                  </span>
                  <span className="block text-[8px] text-slate-400 mt-1">NFC Keyless Connected</span>
                </div>

                {/* Virtual Phone Display */}
                <div className="my-auto flex flex-col items-center">
                  {nfcScanning ? (
                    <div className="text-center space-y-3">
                      <RefreshCw className="w-12 h-12 text-emerald-400 animate-spin mx-auto" />
                      <span className="block text-[10px] text-emerald-400 font-mono tracking-widest animate-pulse">
                        ĐANG QUÉT NFC...
                      </span>
                    </div>
                  ) : (
                    <button
                      onClick={startNfcUnlock}
                      className={`w-28 h-28 rounded-full border-4 flex flex-col items-center justify-center transition-all duration-300 shadow-lg ${
                        unlocked
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400 shadow-emerald-500/20'
                          : 'border-cyan-500/40 bg-cyan-500/5 text-cyan-400 shadow-cyan-500/10 hover:scale-105'
                      }`}
                    >
                      <Zap className={`w-8 h-8 ${unlocked ? 'animate-bounce' : ''}`} />
                      <span className="font-mono text-[9px] font-black mt-2">
                        {unlocked ? 'KHÓA XE' : 'MỞ KHÓA XE'}
                      </span>
                    </button>
                  )}
                </div>

                <div className="text-center bg-slate-950/80 p-2.5 rounded-xl border border-slate-800 text-[10px] text-slate-400">
                  {unlocked ? (
                    <span className="text-emerald-400 font-semibold">Đã liên kết xe VF 5 • Đang chạy</span>
                  ) : (
                    <span>Đến gần tay nắm cửa xe, chạm điện thoại để mở khóa</span>
                  )}
                </div>
              </div>
            </div>

            {/* Virtual Car Dashboard */}
            <div className="space-y-4">
              <span className="block text-[10px] font-mono text-emerald-400 uppercase tracking-wider">Trạng Thái Xe Điện Thực Tế</span>
              
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-4 shadow-inner">
                {/* Lock Indicator */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs text-slate-400">Khóa cửa trung tâm:</span>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                    unlocked ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${unlocked ? 'bg-emerald-400 animate-ping' : 'bg-rose-400'}`}></span>
                    {unlocked ? 'ĐÃ MỞ KHÓA (🔓)' : 'ĐANG KHÓA (🔒)'}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-850">
                    <span className="block text-[9px] text-slate-400">Mức Pin Còn Lại</span>
                    <span className="text-lg font-mono font-bold text-white">{battery}%</span>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                      <div className="bg-emerald-400 h-full" style={{ width: `${battery}%` }}></div>
                    </div>
                  </div>

                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-850">
                    <span className="block text-[9px] text-slate-400">Nhiệt Độ Cabin</span>
                    <span className="text-lg font-mono font-bold text-white">{unlocked ? `${acTemp}°C` : 'Tắt'}</span>
                    <div className="flex gap-2 mt-1">
                      <button
                        disabled={!unlocked}
                        onClick={() => setAcTemp(acTemp - 1)}
                        className="text-[10px] font-bold text-slate-400 hover:text-white px-1 bg-slate-800 rounded disabled:opacity-30"
                      >
                        -
                      </button>
                      <button
                        disabled={!unlocked}
                        onClick={() => setAcTemp(acTemp + 1)}
                        className="text-[10px] font-bold text-slate-400 hover:text-white px-1 bg-slate-800 rounded disabled:opacity-30"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Additional vehicle specs */}
                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-850 space-y-1.5">
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Hệ thống điều hòa:</span>
                    <span className={unlocked ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
                      {unlocked ? 'Đã bật (Tiêu chuẩn)' : 'Đã tắt'}
                    </span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Đèn định vị ban ngày:</span>
                    <span className={unlocked ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
                      {unlocked ? 'Sáng xanh lục bảo' : 'Đã tắt'}
                    </span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Áp suất lốp:</span>
                    <span className={unlocked ? 'text-slate-200' : 'text-slate-500'}>
                      {unlocked ? '2.4 Bar (Ổn định)' : 'Đang giám sát'}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 italic text-center">
                *Thử nghiệm mô phỏng kết nối Bluetooth Low Energy (BLE) kết hợp sóng trường gần NFC.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

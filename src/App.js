import React, { useState } from 'react';

const GlobalStyles = () => (
  <style>{`
        body {
            background-color: #f0f4f8; /* Nền xanh nhạt hơn */
            font-family: 'Inter', sans-serif;
        }
        .hourly-forecast::-webkit-scrollbar {
            height: 6px;
        }
        .hourly-forecast::-webkit-scrollbar-thumb {
            background-color: #a7cced; /* Màu xanh nhạt */
            border-radius: 10px;
        }
        .hourly-forecast::-webkit-scrollbar-track {
            background-color: #e2e8f0; /* gray-200 */
        }
        .location-details {
            transition: max-height 0.4s ease-out, opacity 0.3s ease-out, padding 0.3s ease-out;
            max-height: 0;
            opacity: 0;
            overflow: hidden;
            padding-top: 0 !important;
            padding-bottom: 0 !important;
        }
        .location-details.open {
            max-height: 1500px; /* Đủ lớn để chứa nội dung */
            opacity: 1;
            padding-top: 1rem !important;
            padding-bottom: 1rem !important;
        }
        .accordion-arrow {
            display: inline-block;
            transition: transform 0.3s ease;
        }
        .details-open .accordion-arrow {
            transform: rotate(180deg);
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        .spinner {
            animation: spin 1s linear infinite;
        }
    `}</style>
);

const WeatherIcon = ({ description, className = "h-8 w-8" }) => {
  const icons = {
    'Nắng gắt': (
      <svg xmlns="http://www.w3.org/2000/svg" className={`${className} text-yellow-500`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.325 5.564l-.707.707M6.343 6.343l-.707-.707m12.728 0l-.707-.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    'Nắng nhẹ': (
      <svg xmlns="http://www.w3.org/2000/svg" className={`${className} text-yellow-400`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.325 5.564l-.707.707M6.343 6.343l-.707-.707m12.728 0l-.707-.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 21h4a2 2 0 002-2v-4a2 2 0 00-2-2h-4a2 2 0 00-2 2v4a2 2 0 002 2z" />
      </svg>
    ),
    'Nhiều mây': (
      <svg xmlns="http://www.w3.org/2000/svg" className={`${className} text-gray-400`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 005-5V7a4 4 0 00-4-4H9a5 5 0 00-5 5v2.5" />
      </svg>
    ),
    'Mưa rào': (
      <svg xmlns="http://www.w3.org/2000/svg" className={`${className} text-blue-500`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.5 18H18a2 2 0 002-2v-3a2 2 0 00-2-2h-1.5M17.5 18L15 21m2.5-3l2.5 3M17.5 18L15 15m2.5 3l2.5-3M12 21v-7m0-7v-1m0 8l-.707-.707M12 21l.707-.707M7.5 18H7a2 2 0 01-2-2v-3a2 2 0 012-2h.5M7.5 18L10 21m-2.5-3l-2.5 3M7.5 18L10 15m-2.5 3l-2.5-3m5.5-2a4 4 0 004 4h9a5 5 0 005-5V7a4 4 0 00-4-4H9a5 5 0 00-5 5v2.5" />
      </svg>
    ),
    'Dông bão': (
      <svg xmlns="http://www.w3.org/2000/svg" className={`${className} text-indigo-600`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    'Gió lớn': (
      <svg xmlns="http://www.w3.org/2000/svg" className={`${className} text-gray-500`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.325 5.564l-.707.707M6.343 6.343l-.707-.707m12.728 0l-.707-.707M6.343 17.657l-.707.707M12 21.5c-5.8 0-10.5-4.7-10.5-10.5S6.2 0.5 12 0.5s10.5 4.7 10.5 10.5-4.7 10.5-10.5 10.5z" />
      </svg>
    ),
    'Mặc định': (
      <svg xmlns="http://www.w3.org/2000/svg" className={`${className} text-gray-400`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.325 5.564l-.707.707M6.343 6.343l-.707-.707m12.728 0l-.707-.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  };
  return icons[description] || icons['Mặc định'];
};

// --- Component Spinner ---
const LoadingSpinner = () => (
  <svg className="animate-spin h-5 w-5 text-white mr-2 spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

// --- Component Chính Của Ứng Dụng ---
export default function App() {
  const [locations, setLocations] = useState([]);
  const [locationInput, setLocationInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [openLocationName, setOpenLocationName] = useState(null);

  // --- HÀM LẤY DỮ LIỆU THỜI TIẾT (GIẢ LẬP) ---
  const fetchWeatherData = (locationName) => {
    console.log(`Đang "lấy" dữ liệu cho: ${locationName}`);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (locationName.toLowerCase() === 'error') {
          reject('Không tìm thấy địa điểm này. Vui lòng thử lại.');
          return;
        }

        const randomTemp = Math.floor(Math.random() * 15) + 20; // 20-34
        const weatherDescriptions = ['Nắng gắt', 'Nắng nhẹ', 'Nhiều mây', 'Mưa rào', 'Dông bão', 'Gió lớn'];
        const randomIndex = Math.floor(Math.random() * weatherDescriptions.length);
        const currentDescription = weatherDescriptions[randomIndex];

        const mockData = {
          name: locationName.charAt(0).toUpperCase() + locationName.slice(1),
          current: {
            temp: randomTemp,
            description: currentDescription,
            details: {
              wind: `${Math.floor(Math.random() * 10) + 5} km/h`,
              humidity: `${Math.floor(Math.random() * 30) + 50}%`,
              clouds: `${Math.floor(Math.random() * 80) + 10}%`,
              uv: ['Thấp', 'Trung bình', 'Cao', 'Rất cao'][Math.floor(Math.random() * 4)]
            }
          },
          hourly: [
            { time: "Bây giờ", temp: randomTemp, description: currentDescription },
            { time: "10:00", temp: randomTemp + 1, description: weatherDescriptions[Math.floor(Math.random() * weatherDescriptions.length)] },
            { time: "11:00", temp: randomTemp + 2, description: weatherDescriptions[Math.floor(Math.random() * weatherDescriptions.length)] },
            { time: "12:00", temp: randomTemp + 3, description: weatherDescriptions[Math.floor(Math.random() * weatherDescriptions.length)] },
            { time: "13:00", temp: randomTemp + 2, description: weatherDescriptions[Math.floor(Math.random() * weatherDescriptions.length)] },
            { time: "14:00", temp: randomTemp + 1, description: weatherDescriptions[Math.floor(Math.random() * weatherDescriptions.length)] },
          ],
          daily: [
            { day: "Hôm nay", high: randomTemp + 3, low: randomTemp - 2, description: currentDescription },
            { day: "Thứ 3", high: randomTemp + 4, low: randomTemp - 1, description: weatherDescriptions[Math.floor(Math.random() * weatherDescriptions.length)] },
            { day: "Thứ 4", high: randomTemp + 2, low: randomTemp - 2, description: weatherDescriptions[Math.floor(Math.random() * weatherDescriptions.length)] },
            { day: "Thứ 5", high: randomTemp + 1, low: randomTemp - 3, description: weatherDescriptions[Math.floor(Math.random() * weatherDescriptions.length)] },
            { day: "Thứ 6", high: randomTemp + 3, low: randomTemp - 1, description: weatherDescriptions[Math.floor(Math.random() * weatherDescriptions.length)] },
            { day: "Thứ 7", high: randomTemp + 5, low: randomTemp, description: weatherDescriptions[Math.floor(Math.random() * weatherDescriptions.length)] },
            { day: "CN", high: randomTemp + 4, low: randomTemp - 1, description: weatherDescriptions[Math.floor(Math.random() * weatherDescriptions.length)] },
          ]
        };
        resolve(mockData);
      }, 800);
    });
  }

  // --- XỬ LÝ SỰ KIỆN ---

  const handleAddLocation = async (e) => {
    e.preventDefault(); // Ngăn form submit
    const locationName = locationInput.trim();

    if (!locationName) {
      setErrorMessage('Vui lòng nhập tên địa điểm.');
      return;
    }
    if (locations.find(loc => loc.name.toLowerCase() === locationName.toLowerCase())) {
      setErrorMessage('Địa điểm này đã được thêm.');
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    try {
      const weatherData = await fetchWeatherData(locationName);
      setLocations([...locations, weatherData]);
      setLocationInput('');
    } catch (error) {
      setErrorMessage(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleDetails = (name) => {
    setOpenLocationName(openLocationName === name ? null : name);
  };

  return (
    <>
      <GlobalStyles />
      <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-xl my-0 sm:my-8 rounded-none sm:rounded-xl overflow-hidden border border-gray-200">

        {/* Header */}
        <header className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-5 shadow-lg">
          <h1 className="text-2xl font-bold text-center tracking-wide flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 005-5V7a4 4 0 00-4-4H9a5 5 0 00-5 5v2.5" />
            </svg>
            Theo dõi thời tiết
          </h1>
        </header>

        {/* Phần thêm địa điểm */}
        <section className="p-4 border-b border-gray-100 bg-gray-50">
          <form onSubmit={handleAddLocation} className="flex space-x-2">
            <input
              type="text"
              id="location-input"
              placeholder="Thêm địa điểm mới (ví dụ: Hà Nội)"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors duration-200 text-gray-700 placeholder-gray-400"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              disabled={isLoading}
            />
            <button
              type="submit"
              id="add-location-btn"
              className="px-5 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg shadow-md hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-all duration-200 flex items-center justify-center w-28" // Thêm w-28 để cố định chiều rộng
              disabled={isLoading}
            >
              {isLoading ? (
                <LoadingSpinner />
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Thêm
                </>
              )}
            </button>
          </form>
          {errorMessage && <p className="text-red-500 text-sm mt-2">{errorMessage}</p>}
        </section>

        {/* Danh sách các địa điểm đã thêm */}
        <main id="location-list" className="p-4 space-y-4 overflow-y-auto flex-1">
          {locations.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.727A8 8 0 016.343 7.273L17.657 16.727zm0 0a8 8 0 11-11.314 0A8 8 0 0117.657 16.727zm-1.765-2.072a4 4 0 01-5.657 0m5.657 0a4 4 0 01-5.657 0" />
              </svg>
              <p className="text-lg">Chưa có địa điểm nào.</p>
              <p className="text-sm">Hãy thêm một địa điểm để bắt đầu theo dõi thời tiết!</p>
            </div>
          ) : (
            locations.map((data) => {
              const isOpen = openLocationName === data.name;
              return (
                <div key={data.name} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 transition-all duration-300 hover:shadow-xl">
                  {/* Phần tóm tắt */}
                  <div
                    className={`location-summary p-5 flex justify-between items-center cursor-pointer hover:bg-blue-50 transition-colors duration-200 ${isOpen ? 'details-open' : ''}`}
                    onClick={() => handleToggleDetails(data.name)}
                  >
                    <div className="flex items-center space-x-4">
                      <WeatherIcon description={data.current.description} />
                      <div>
                        <h2 className="text-xl font-bold text-gray-800">{data.name}</h2>
                        <p className="text-blue-600 text-sm font-medium">{data.current.description}</p>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0 pl-4">
                      <p className="text-4xl font-extrabold text-gray-900">{data.current.temp}°C</p>
                      <span className="text-blue-600 text-sm font-medium accordion-toggle flex items-center justify-end mt-1">
                        {isOpen ? 'Thu gọn ' : 'Chi tiết '}
                        <span className="accordion-arrow ml-1 text-gray-500">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Phần chi tiết (ẩn/hiện) */}
                  <div className={`location-details p-4 border-t border-gray-100 bg-gray-50 ${isOpen ? 'open' : ''}`}>
                    {/* Chi tiết hôm nay */}
                    <div className="mb-5 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                      <h3 className="text-lg font-semibold mb-3 text-gray-800">Chi tiết hôm nay</h3>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <p className="text-gray-700 flex items-center"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.836 1.582A8.001 8.001 0 005.943 5.636M18.58 12H19a2 2 0 012 2v3a2 2 0 01-2 2h-2.58m-11.378-5.748A8.001 8.001 0 0118.057 18.364M5.419 12H5a2 2 0 00-2 2v3a2 2 0 002 2h2.58" /></svg> Gió: <span className="font-medium text-gray-900 ml-1">{data.current.details.wind}</span></p>
                        <p className="text-gray-700 flex items-center"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg> Độ ẩm: <span className="font-medium text-gray-900 ml-1">{data.current.details.humidity}</span></p>
                        <p className="text-gray-700 flex items-center"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 005-5V7a4 4 0 00-4-4H9a5 5 0 00-5 5v2.5" /></svg> Mây: <span className="font-medium text-gray-900 ml-1">{data.current.details.clouds}</span></p>
                        <p className="text-gray-700 flex items-center"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.325 5.564l-.707.707M6.343 6.343l-.707-.707m12.728 0l-.707-.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg> UV: <span className="font-medium text-gray-900 ml-1">{data.current.details.uv}</span></p>
                      </div>
                    </div>

                    {/* Dự báo hàng giờ */}
                    <div className="mb-5 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                      <h3 className="text-lg font-semibold mb-3 text-gray-800">Dự báo hàng giờ</h3>
                      <div className="hourly-forecast flex overflow-x-auto space-x-3 pb-2">
                        {data.hourly.map((hour, index) => (
                          <div key={index} className="flex-shrink-0 flex flex-col items-center w-20 text-center p-2 bg-white rounded-lg shadow-sm border border-gray-100">
                            <p className="text-xs font-medium text-gray-600">{hour.time}</p>
                            <div className="my-1"><WeatherIcon description={hour.description} className="h-6 w-6" /></div>
                            <p className="text-base font-bold text-gray-800">{hour.temp}°C</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Dự báo 7 ngày */}
                    <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                      <h3 className="text-lg font-semibold mb-3 text-gray-800">Dự báo 7 ngày tới</h3>
                      <div className="space-y-2">
                        {data.daily.map((day, index) => (
                          <div key={index} className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors">
                            <p className="font-medium text-gray-700 w-1/4">{day.day}</p>
                            <div className="w-1/4 text-center"><WeatherIcon description={day.description} className="h-6 w-6 mx-auto" /></div>
                            <p className="text-gray-600 w-1/2 text-right">
                              <span className="font-bold text-gray-800">{day.high}°</span> / <span className="text-gray-500">{day.low}°</span>
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </main>

        {/* Footer (tùy chọn) */}
        <footer className="text-center text-gray-500 text-sm p-4 border-t border-gray-100 bg-gray-50">
          &copy; {new Date().getFullYear()} Ứng dụng thời tiết.
        </footer>
      </div>
    </>
  );
}

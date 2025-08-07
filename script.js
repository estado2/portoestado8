// 전역 변수
let currentData = [];
let lastProcessedRow = 0;
let animation = null;

// Google Sheets API 설정
const SHEET_ID = ''; // 실제 사용 시 설정
const API_KEY = ''; // 실제 사용 시 설정
const RAW_DATA_SHEET = 'raw_data';
const PROCESSED_DATA_SHEET = 'processed_data';

// 날짜 관련 함수
function getYesterday() {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    return yesterday;
}

function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}년 ${month}월 ${day}일`;
}

function formatDateTime(date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${formatDate(date)} ${hours}:${minutes}`;
}

// 숫자 포맷팅
function formatNumber(num) {
    return num.toLocaleString();
}

// 랭킹 변동 표시
function getRankChangeDisplay(change) {
    if (change > 0) {
        return `<span class="change-up">▲ +${change}</span>`;
    } else if (change < 0) {
        return `<span class="change-down">▼ ${change}</span>`;
    } else {
        return `<span class="change-same">-</span>`;
    }
}

// 랭킹 클래스 반환
function getRankClass(rank) {
    if (rank === 1) return 'rank rank-1';
    if (rank === 2) return 'rank rank-2';
    if (rank === 3) return 'rank rank-3';
    return 'rank';
}

// 샘플 데이터 (Google Sheets 연동 전 테스트용)
function getSampleData() {
    return [
        { name: "김철수", dailySteps: 12500, totalSteps: 87500, rankChange: 0, rank: 1 },
        { name: "이영희", dailySteps: 11800, totalSteps: 82600, rankChange: 1, rank: 2 },
        { name: "박민수", dailySteps: 11200, totalSteps: 78400, rankChange: -1, rank: 3 },
        { name: "최지영", dailySteps: 10800, totalSteps: 75600, rankChange: 0, rank: 4 },
        { name: "정현우", dailySteps: 10200, totalSteps: 71400, rankChange: 2, rank: 5 },
        { name: "한소영", dailySteps: 9800, totalSteps: 68600, rankChange: -1, rank: 6 },
        { name: "윤태호", dailySteps: 9200, totalSteps: 64400, rankChange: 0, rank: 7 },
        { name: "임수진", dailySteps: 8800, totalSteps: 61600, rankChange: 1, rank: 8 },
        { name: "강동현", dailySteps: 8400, totalSteps: 58800, rankChange: -2, rank: 9 },
        { name: "조미영", dailySteps: 8000, totalSteps: 56000, rankChange: 0, rank: 10 }
    ];
}

// 통계 업데이트
function updateStats(data) {
    const totalUsers = data.length;
    const totalSteps = data.reduce((sum, user) => sum + user.totalSteps, 0);
    const avgSteps = Math.round(totalSteps / totalUsers);

    document.getElementById('totalUsers').textContent = formatNumber(totalUsers);
    document.getElementById('totalSteps').textContent = formatNumber(totalSteps);
    document.getElementById('avgSteps').textContent = formatNumber(avgSteps);
}

// 랭킹 테이블 업데이트
function updateRankingTable(data) {
    const tbody = document.getElementById('rankingTableBody');
    tbody.innerHTML = '';

    data.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="${getRankClass(user.rank)}">${user.rank}</td>
            <td>${getRankChangeDisplay(user.rankChange)}</td>
            <td>${user.name}</td>
            <td>${formatNumber(user.dailySteps)}</td>
            <td>${formatNumber(user.totalSteps)}</td>
        `;
        tbody.appendChild(row);
    });
}

// 마지막 업데이트 시간 표시
function updateLastUpdateTime() {
    const now = new Date();
    document.getElementById('lastUpdate').textContent = formatDateTime(now);
}

// Google Sheets API 호출
async function fetchSheetData() {
    try {
        if (!SHEET_ID || !API_KEY) {
            console.log('Google Sheets 설정이 필요합니다. 샘플 데이터를 사용합니다.');
            return getSampleData();
        }

        const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RAW_DATA_SHEET}?key=${API_KEY}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.values) {
            return processRawData(data.values);
        }
        return getSampleData();
    } catch (error) {
        console.error('Google Sheets 데이터 가져오기 실패:', error);
        return getSampleData();
    }
}

// Raw 데이터 처리
function processRawData(rawData) {
    if (rawData.length <= 1) return getSampleData();

    const userData = {};

    // 헤더 제외하고 데이터 처리
    for (let i = 1; i < rawData.length; i++) {
        const row = rawData[i];
        if (row.length < 3) continue;

        const name = row[0];
        const date = row[1];
        const dailySteps = parseInt(row[2]) || 0;

        if (!userData[name]) {
            userData[name] = {
                name: name,
                dailySteps: dailySteps,
                totalSteps: dailySteps,
                lastDate: date
            };
        } else {
            userData[name].totalSteps += dailySteps;
            userData[name].dailySteps = dailySteps;
            userData[name].lastDate = date;
        }
    }

    // 누적 걸음수로 정렬
    const sortedUsers = Object.values(userData).sort((a, b) => b.totalSteps - a.totalSteps);

    // 랭킹 변동 계산 (실제로는 이전 데이터와 비교 필요)
    sortedUsers.forEach((user, index) => {
        user.rank = index + 1;
        user.rankChange = 0; // 실제로는 이전 랭킹과 비교
    });

    return sortedUsers;
}

// 데이터 새로고침
async function refreshData() {
    try {
        console.log('데이터 새로고침 중...');
        
        const data = await fetchSheetData();
        currentData = data;
        
        updateStats(data);
        updateRankingTable(data);
        updateLastUpdateTime();
        
        console.log('데이터 새로고침 완료');
    } catch (error) {
        console.error('데이터 새로고침 실패:', error);
    }
}

// 주기적 데이터 확인 (5분마다)
function startPeriodicCheck() {
    setInterval(async () => {
        try {
            const data = await fetchSheetData();
            const hasNewData = data.length > lastProcessedRow;
            
            if (hasNewData) {
                lastProcessedRow = data.length;
                currentData = data;
                updateStats(data);
                updateRankingTable(data);
                updateLastUpdateTime();
                console.log('새로운 데이터가 감지되어 업데이트되었습니다.');
            }
        } catch (error) {
            console.error('주기적 데이터 확인 실패:', error);
        }
    }, 5 * 60 * 1000); // 5분마다
}

// Lottie 애니메이션 초기화
function initAnimation() {
    try {
        animation = lottie.loadAnimation({
            container: document.getElementById('lottieContainer'),
            renderer: 'svg',
            loop: true,
            autoplay: true,
            path: 'assets/walk_point_main.json'
        });

        animation.addEventListener('DOMLoaded', function() {
            console.log('Lottie 애니메이션이 로드되었습니다.');
        });

        animation.addEventListener('error', function(error) {
            console.error('Lottie 애니메이션 로드 실패:', error);
            // 애니메이션 로드 실패 시 대체 텍스트 표시
            document.getElementById('lottieContainer').innerHTML = 
                '<div style="color: white; font-size: 2em;">🚶‍♂️</div>';
        });
    } catch (error) {
        console.error('애니메이션 초기화 실패:', error);
        document.getElementById('lottieContainer').innerHTML = 
            '<div style="color: white; font-size: 2em;">🚶‍♂️</div>';
    }
}

// Google Sheets 설정 함수
function setupGoogleSheets(sheetId, apiKey) {
    SHEET_ID = sheetId;
    API_KEY = apiKey;
    console.log('Google Sheets 설정이 완료되었습니다.');
    refreshData(); // 설정 후 즉시 데이터 새로고침
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    console.log('만보기 랭킹 대시보드 초기화 중...');
    
    // 날짜 정보 설정
    const yesterday = getYesterday();
    document.getElementById('dataDate').textContent = formatDate(yesterday);
    
    // 초기 데이터 로드
    refreshData();
    
    // Lottie 애니메이션 초기화
    initAnimation();
    
    // 주기적 데이터 확인 시작
    startPeriodicCheck();
    
    console.log('만보기 랭킹 대시보드가 준비되었습니다!');
});

// 전역 함수로 노출 (브라우저 콘솔에서 사용)
window.setupGoogleSheets = setupGoogleSheets;
window.refreshData = refreshData; 
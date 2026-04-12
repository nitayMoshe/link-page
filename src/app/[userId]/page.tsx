import { Metadata } from "next";

// 1. הגדרת המבנה של המידע שמגיע מהשרת
interface UserProfile {
  firstName: string;
  lastName: string;
  profilePicture: string;
  video?: {
    thumbnailUrl?: string;
    playbackUrl?: string;
  };
}

// 2. פונקציה לשליפת המידע מהשרת
async function getProfile(userId: string): Promise<UserProfile | null> {
  // 1. Try to fetch from real server (This will fail for now, which is expected)
  try {
    // We use a placeholder URL since you don't know the real one yet.
    // Later, you can change this in Vercel Environment Variables.
    const backendUrl =
      process.env.NEXT_PUBLIC_API_URL || "https://api.vme-value.com";

    const res = await fetch(`${backendUrl}/api/public/user-profile/${userId}`, {
      next: { revalidate: 60 },
    });

    if (res.ok) return res.json();
  } catch (error) {
    console.log("Backend not ready, switching to Mock Data");
  }

  // 2. FALLBACK: Return Mock Data (So the site looks good on Vercel)
  // This is what users will see until your coworker updates the backend.
  return {
    firstName: "דניאל", // Demo Name
    lastName: "כהן",
    profilePicture: "/assets/placeholder-user.jpeg", // Make sure this image exists in public/assets!
    video: {
      // You can put a link to a real MP4 here if you want to test the video player
      playbackUrl: "",
      thumbnailUrl: "",
    },
  };
}

type Props = {
  params: Promise<{ userId: string }>;
};

// 3. יצירת המטא-דאטה (בשביל התצוגה בוואטסאפ/פייסבוק)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { userId } = await params;
  const profile = await getProfile(userId);

  if (!profile) return { title: "VME Profile" };

  return {
    title: `${profile.firstName} on VME`,
    description: "Check out my vibe on VME!",
    openGraph: {
      images: profile.profilePicture ? [profile.profilePicture] : [],
    },
  };
}

// 4. הרכיב הראשי של הדף
export default async function ProfilePage({ params }: Props) {
  const { userId } = await params;
  const profile = await getProfile(userId);

  // נתונים דיפולטיביים למקרה שהשרת לא עונה או היוזר לא נמצא
  const userData = profile || {
    firstName: "User",
    lastName: "",
    profilePicture: "/placeholder.jpg", // שים לב: אם אין תמונה, זה יציג ריבוע ריק
    video: null,
  };

  return (
    <div
      className="min-h-screen bg-[#E0ECEE] flex justify-center font-sans text-center text-[#1B3B59]"
      dir="rtl"
    >
      <div className="w-full max-w-md bg-[#E0ECEE] min-h-screen flex flex-col items-center py-8 px-6 shadow-2xl">
        {/* כותרת */}
        <h1 className="text-3xl font-black text-[#D43475] mb-6 tracking-wide drop-shadow-sm">
          מרגישים את ה VIBE?
        </h1>

        {/* שם המשתמש */}
        <div className="mb-4">
          <p className="text-xl font-extrabold text-[#1B3B59]">
            {`${userData.firstName || ""} ${userData.lastName || ""}`.trim() || "VME"}
          </p>
        </div>

        {/* --- אזור הוידאו --- */}
        <div className="relative w-full aspect-[9/16] bg-black rounded-[2rem] overflow-hidden shadow-lg mb-6 border-4 border-white">
          {userData.video?.playbackUrl ? (
            // אם יש וידאו מהשרת - מציגים אותו
            <video
              src={userData.video.playbackUrl}
              poster={userData.video.thumbnailUrl || userData.profilePicture} // תמונה עד שהוידאו נטען
              controls // כפתורי ניגון/עצירה
              className="w-full h-full object-cover" // מוודא שהוידאו מכסה את כל הריבוע בלי שוליים שחורים
              playsInline // חשוב למובייל (שלא יפתח מסך מלא אוטומטית)
            />
          ) : (
            // אם אין וידאו - מציגים את תמונת הפרופיל
            <img
              src={userData.profilePicture}
              alt={userData.firstName}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* משולש קטן */}
        <div
          className="w-0 h-0 
          border-l-[10px] border-l-transparent
          border-t-[15px] border-t-[#F18F67]
          border-r-[10px] border-r-transparent
          mb-4"
        ></div>

        <h2 className="text-[#1B3B59] font-black text-2xl mb-2 tracking-widest uppercase">
          HEY YOU
        </h2>

        <div className="text-[#1B3B59] font-medium text-lg leading-relaxed mb-6">
          <p>זו הצצה למי שאני</p>
          <p>אם סיקרנתי אותך</p>
          <p>ובא לך לראות עוד</p>
          <p className="font-bold">תמצאו אותי ב-</p>
        </div>

        {/* לוגו VME מהתיקייה שלך */}
        <div className="mb-6 flex justify-center">
          <img
            src="/assets/Vme_logo.png"
            alt="VME"
            className="h-12 w-auto object-contain"
          />
        </div>

        {/* כפתורי חנויות */}
        <div className="flex flex-col gap-4 w-full px-4 mb-10">
          <a
            href="#"
            className="relative group transition-transform active:scale-95"
          >
            <div className="absolute inset-0 bg-[#F18F67] rounded-full translate-y-1 translate-x-0"></div>
            <div className="relative bg-white border-2 border-[#F18F67] rounded-full py-3 flex items-center justify-center">
              <span className="text-[#D43475] font-bold text-lg">
                להורדה ב App Store
              </span>
            </div>
          </a>

          <a
            href="#"
            className="relative group transition-transform active:scale-95"
          >
            <div className="absolute inset-0 bg-[#F18F67] rounded-full translate-y-1 translate-x-0"></div>
            <div className="relative bg-white border-2 border-[#F18F67] rounded-full py-3 flex items-center justify-center">
              <span className="text-[#D43475] font-bold text-lg">
                להורדה ב Google Play
              </span>
            </div>
          </a>
        </div>

        {/* טקסט תחתון */}
        <div className="text-sm font-medium space-y-4 mb-8">
          <p className="font-bold text-base">
            מיד לאחר ההרשמה תהיה לכם גישה
            <br />
            לפרופיל דרך לינק זה
          </p>
          <div className="w-full h-px bg-gray-300 my-4 opacity-50"></div>
          <p>
            וימי היא פלטפורמת היכרויות
            <br />
            מבוססת חיבור אנושי
          </p>
          <p>
            וימי היא המקום בו תוכלו להרגיש
            <br />
            אם יש חיבור אמיתי
            <br />
            לפני שאתם משקיעים זמן ואנרגיה
            <br />
            בשיחות אינסופיות
            <br />
            ודייטים לא רלוונטים
          </p>
          <p>מוזמנים להצטרף אלינו</p>
        </div>

        <div className="text-4xl text-[#D43475] mt-auto">♥</div>
      </div>
    </div>
  );
}

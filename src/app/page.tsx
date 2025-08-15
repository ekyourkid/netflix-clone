import Image from 'next/image';
import Link from 'next/link';

const profiles = [
  {
    name: 'Andri',
    ariaLabel: 'Murat profiline geçiş yap', // "Switch to Murat's profile"
  },
  {
    name: 'Romi',
    bgColor: 'bg-green-700',
    ariaLabel: 'Umut profiline geçiş yap', // "Switch to Umut's profile"
  },
  {
    name: 'Ageng',
    bgColor: 'bg-red-600',
    ariaLabel: 'Kemal profiline geçiş yap', // "Switch to Kemal's profile"
  },
  {
    name: 'Ruben',
    ariaLabel: 'Çocuk profiline geçiş yap', // "Switch to the Kid's profile"
  },
];

export default function ProfilesPage() {
  return (
    <main className="text-white min-h-screen flex flex-col justify-center items-center">
      <div className="text-center">
        <h2 className="text-3xl md:text-5xl mb-8">Who&apos;s watching?</h2>

        <ul
          className="flex flex-wrap justify-center gap-4 md:gap-8"
          aria-label="Kullanıcı profilleri"
        >
          {profiles.map((profile) => (
            <li key={profile.name}>
              <Link
                href="/home"
                className="group flex flex-col items-center gap-2"
                aria-label={profile.ariaLabel}
              >
                <Image
                  src={'/images/account.png'}
                  alt="Profie"
                  width={160}
                  height={160}
                />
                <p className="text-gray-400 group-hover:text-white transition-colors text-lg">
                  {profile.name}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <button
            className="cursor-pointer border-2 border-gray-500 text-gray-500 py-2 px-6 text-lg tracking-wider hover:border-white hover:text-white transition-colors"
            aria-label="Profilleri yönet sayfasına git" // "Go to the manage profiles page"
          >
            Manage Profile
          </button>
        </div>
      </div>
    </main>
  );
}

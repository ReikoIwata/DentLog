import Image from "next/image";

interface ReminderCardProps {
  title: string;
  description: string;
  iconPath?: string;
}

export default function ReminderCard({
  title,
  description,
  iconPath,
}: ReminderCardProps) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-300 flex items-center space-x-4 w-full">
      {iconPath && (
        <div className="relative w-10 h-10 flex-shrink-0">
          <Image src={iconPath} alt={title} fill className="object-contain" />
        </div>
      )}

      {/* テキストエリア */}
      <div className="flex-1">
        <h3 className="font-bold text-blue-500 text-sm tracking-widest mb-1">
          {title}
        </h3>
        <p className="font-mono font-bold text-base text-gray-800 leading-tight mt-0.5">
          {description}
        </p>
      </div>
    </div>
  );
}

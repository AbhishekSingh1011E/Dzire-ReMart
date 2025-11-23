import { FiTruck, FiShield, FiCreditCard, FiGift } from 'react-icons/fi';

export default function FeaturesBar() {
  const features = [
    {
      icon: <FiTruck className="text-3xl text-blue-600" />,
      title: 'Fast delivery',
      subtitle: 'At a good time for you',
    },
    {
      icon: <FiShield className="text-3xl text-green-600" />,
      title: 'Equipment insurance',
      subtitle: 'Protects financial cost',
    },
    {
      icon: <FiCreditCard className="text-3xl text-purple-600" />,
      title: 'Installment and credit',
      subtitle: 'Buy now and pay later',
    },
    {
      icon: <FiGift className="text-3xl text-orange-600" />,
      title: 'Earn bonuses, rewards',
      subtitle: 'Discount and points',
    },
  ];

  return (
    <div className="bg-white border-y">
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <div className="bg-gray-100 rounded-full p-3">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


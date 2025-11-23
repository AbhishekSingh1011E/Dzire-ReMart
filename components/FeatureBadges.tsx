import { Truck, Shield, CreditCard, Gift } from 'lucide-react';

export default function FeatureBadges() {
  const features = [
    {
      icon: <Truck className="w-8 h-8 text-blue-500" />,
      title: 'Fast delivery',
      description: 'At a good time for you',
      bgColor: 'bg-blue-50',
    },
    {
      icon: <Shield className="w-8 h-8 text-cyan-500" />,
      title: 'Equipment insurance',
      description: 'Protects financial cost',
      bgColor: 'bg-cyan-50',
    },
    {
      icon: <CreditCard className="w-8 h-8 text-sky-500" />,
      title: 'Installment and credit',
      description: 'Buy now and pay later',
      bgColor: 'bg-sky-50',
    },
    {
      icon: <Gift className="w-8 h-8 text-teal-500" />,
      title: 'Earn bonuses, rewards',
      description: 'Discount and points',
      bgColor: 'bg-teal-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
      {features.map((feature, index) => (
        <div
          key={index}
          className={`${feature.bgColor} rounded-xl p-6 flex items-center gap-4 hover:shadow-md transition-shadow`}
        >
          <div className="flex-shrink-0">{feature.icon}</div>
          <div>
            <h3 className="font-semibold text-gray-800 text-sm">{feature.title}</h3>
            <p className="text-gray-600 text-xs mt-1">{feature.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}


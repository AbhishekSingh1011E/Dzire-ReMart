import { Truck, Shield, CreditCard, Gift } from 'lucide-react';

export default function FeatureIcons() {
  const features = [
    {
      icon: Truck,
      title: 'Fast delivery',
      description: 'At a good time for you',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-500',
    },
    {
      icon: Shield,
      title: 'Equipment insurance',
      description: 'Protects financial cost',
      bgColor: 'bg-cyan-50',
      iconColor: 'text-cyan-500',
    },
    {
      icon: CreditCard,
      title: 'Installment and credit',
      description: 'Buy now and pay later',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-500',
    },
    {
      icon: Gift,
      title: 'Earn bonuses, rewards',
      description: 'Discount and points',
      bgColor: 'bg-cyan-50',
      iconColor: 'text-cyan-500',
    },
  ];

  return (
    <div className="bg-white py-6 border-y border-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className={`${feature.bgColor} p-3 rounded-lg`}>
                <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
              </div>
              <div>
                <h3 className="font-medium text-gray-800">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

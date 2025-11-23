import { MessageCircle } from 'lucide-react';

export default function BlogSection() {
  const blogPosts = [
    {
      id: 1,
      title: 'Coupon for Samsung TV give 10%',
      date: 'July 18, 2022',
      comments: 0,
      image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=300',
    },
    {
      id: 2,
      title: 'Sticky AutoContents Panel',
      date: 'May 22, 2022',
      comments: 4,
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300',
    },
    {
      id: 3,
      title: 'Scorebox in sidebar',
      date: 'May 20, 2022',
      comments: 0,
      image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=300',
    },
    {
      id: 4,
      title: 'Example of AutoContent List and Review',
      date: 'April 03, 2022',
      comments: 7,
      image: 'https://images.unsplash.com/photo-1585856262096-4160b0f84e90?w=300',
    },
    {
      id: 5,
      title: 'Elementor and Content Egg Offer Modules',
      date: 'July 31, 2022',
      comments: 0,
      image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300',
    },
    {
      id: 6,
      title: 'Win 100% Cashback Every Week with Metro Card Recharge',
      date: 'June 24, 2022',
      comments: 0,
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300',
    },
    {
      id: 7,
      title: 'Get flat 25% off on orders of $22 & above on paying with SBI credit',
      date: 'June 24, 2022',
      comments: 0,
      image: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?w=300',
    },
    {
      id: 8,
      title: 'Upto 75% Off on Everyday Essentials',
      date: 'June 24, 2022',
      comments: 0,
      image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=300',
    },
  ];

  return (
    <section className="py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Blog</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gray-200 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-4">
                <h3 className="font-medium text-gray-800 mb-2 line-clamp-2 hover:text-primary cursor-pointer">
                  {post.title}
                </h3>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{post.date}</span>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

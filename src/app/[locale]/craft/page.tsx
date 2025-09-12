'use client';

import { useTranslations } from 'next-intl';

export default function CraftPage() {
  const t = useTranslations('navigation');
  const projects = [
    {
      id: '1',
      title: '개인 블로그',
      description:
        'Next.js와 TypeScript를 사용하여 만든 개인 블로그입니다. 마크다운 에디터와 CRUD 기능을 포함하고 있습니다.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand'],
      image: '/api/placeholder/400/250',
      githubUrl: 'https://github.com/yourusername/personal-blog',
      liveUrl: 'https://your-blog.vercel.app',
      status: '완료',
    },
    {
      id: '2',
      title: '할일 관리 앱',
      description:
        'React와 Firebase를 사용하여 만든 실시간 할일 관리 애플리케이션입니다.',
      technologies: ['React', 'Firebase', 'Tailwind CSS'],
      image: '/api/placeholder/400/250',
      githubUrl: 'https://github.com/yourusername/todo-app',
      liveUrl: 'https://your-todo-app.vercel.app',
      status: '진행중',
    },
    {
      id: '3',
      title: '날씨 앱',
      description:
        'OpenWeatherMap API를 활용하여 만든 날씨 정보 애플리케이션입니다.',
      technologies: ['React', 'TypeScript', 'OpenWeatherMap API'],
      image: '/api/placeholder/400/250',
      githubUrl: 'https://github.com/yourusername/weather-app',
      liveUrl: 'https://your-weather-app.vercel.app',
      status: '완료',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case '완료':
        return 'bg-green-100 text-green-800';
      case '진행중':
        return 'bg-yellow-100 text-yellow-800';
      case '계획':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🎨 Craft</h1>
          <p className="text-lg text-gray-600">
            개발 과정에서 만든 프로젝트들과 그 과정에서의 경험을 공유합니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(project => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500 text-sm">프로젝트 이미지</span>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900">
                    {project.title}
                  </h3>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {project.description}
                </p>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">
                    사용 기술
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map(tech => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-gray-900 text-white text-center py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      GitHub
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            프로젝트 제안
          </h2>
          <p className="text-gray-600 mb-4">
            새로운 프로젝트 아이디어나 협업 제안이 있으시다면 언제든 연락주세요!
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">
                💡 아이디어 공유
              </h3>
              <p className="text-gray-600 text-sm">
                흥미로운 프로젝트 아이디어나 기술적 도전 과제를 함께
                논의해보세요.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">🤝 협업 제안</h3>
              <p className="text-gray-600 text-sm">
                오픈소스 프로젝트나 공동 개발 프로젝트에 참여하고 싶으시다면
                연락주세요.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

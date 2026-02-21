import { useNavigate, useLocation } from 'react-router-dom';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    backPath?: string;
    showBreadcrumbs?: boolean;
    actions?: React.ReactNode;
}

export default function PageHeader({
    title,
    subtitle,
    backPath,
    showBreadcrumbs = true,
    actions
}: PageHeaderProps) {
    const navigate = useNavigate();
    const location = useLocation();

    const generateBreadcrumbs = () => {
        const paths = location.pathname.split('/').filter(Boolean);
        const breadcrumbs = [{ name: 'Home', path: '/' }];

        let currentPath = '';
        paths.forEach((path, _index) => {
            currentPath += `/${path}`;
            const name = path
                .split('-')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');

            breadcrumbs.push({
                name,
                path: currentPath,
            });
        });

        return breadcrumbs;
    };

    const breadcrumbs = showBreadcrumbs ? generateBreadcrumbs() : [];

    const handleBack = () => {
        if (backPath) {
            navigate(backPath);
        } else {
            navigate(-1);
        }
    };

    return (
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
            <div className="px-6 py-4">
                {/* Breadcrumbs */}
                {showBreadcrumbs && breadcrumbs.length > 1 && (
                    <nav className="flex items-center space-x-2 text-sm mb-3">
                        {breadcrumbs.map((crumb, index) => (
                            <div key={crumb.path} className="flex items-center">
                                {index > 0 && (
                                    <i className="ri-arrow-right-s-line text-gray-400 mx-1"></i>
                                )}
                                <button
                                    onClick={() => navigate(crumb.path)}
                                    className={`${index === breadcrumbs.length - 1
                                        ? 'text-gov-blue font-semibold'
                                        : 'text-gray-500 hover:text-gov-blue'
                                        } transition-colors cursor-pointer`}
                                >
                                    {crumb.name}
                                </button>
                            </div>
                        ))}
                    </nav>
                )}

                {/* Header Content */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        {/* Back Button */}
                        <button
                            onClick={handleBack}
                            className="flex items-center justify-center w-9 h-9 rounded-lg bg-gray-100 hover:bg-gov-blue-50 hover:text-gov-blue transition-all group cursor-pointer border border-gray-200"
                            title="Go back"
                        >
                            <i className="ri-arrow-left-line text-lg group-hover:scale-110 transition-transform"></i>
                        </button>

                        {/* Title & Subtitle */}
                        <div>
                            <h1 className="text-xl font-bold text-gray-900">{title}</h1>
                            {subtitle && (
                                <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    {actions && (
                        <div className="flex items-center space-x-3">
                            {actions}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

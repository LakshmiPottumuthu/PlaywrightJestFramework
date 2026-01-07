import Subheader from '../_components/Subheader/Subheader';

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-1 flex-col overflow-hidden">
            <Subheader />
            {children}
        </div>
    );
}

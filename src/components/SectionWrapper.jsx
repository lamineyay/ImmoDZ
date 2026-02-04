export default function SectionWrapper({ children, id }) {
    return (
        <section id={id} className="py-5 d-flex justify-content-center">
            <div className="container bg-dark text-white border border-white rounded p-4 shadow">
            {children}
            </div>
        </section>
    );
    }
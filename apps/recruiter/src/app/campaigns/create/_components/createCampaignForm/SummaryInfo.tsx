interface SummaryInfoProps {
    label: string;
    info: string;
    errorMessage?: string;
}

export default function SummaryInfo({ label, info, errorMessage }: SummaryInfoProps) {
    return (
        <div className="text-right">
            {errorMessage ? (
                <span className="textsize-body-m font-body-primary text-error text-nowrap">{errorMessage}</span>
            ) : (
                <>
                    <span className="textsize-body-m text-action-primary block font-semibold text-nowrap">{label}</span>
                    <span className="textsize-body-s text-body-subtle text-nowrap">{info}</span>
                </>
            )}
        </div>
    );
}

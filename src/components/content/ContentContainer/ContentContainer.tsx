import { useParams } from "react-router-dom";
import PageContent from "../PageContent";
import { useEffect, useState } from "react";
import { useGlobalLoading } from "../../loading/GlobalLoadingContext";


export default function ContentContainer() {
    const { bookId } = useParams();
    const [loading, setLoading] = useState(false);
    const { startLoading } = useGlobalLoading();

    useEffect(() => {
        if (!loading) {
            return;
        }

        return startLoading();
    }, [loading, startLoading]);

    if (!bookId) {
        return <div>Book not found</div>;
    }

    return (
        <div className="content-container">
            <PageContent
                bookId={Number(bookId)}
                onLoadingChange={setLoading}
            />
        </div>
    );
}
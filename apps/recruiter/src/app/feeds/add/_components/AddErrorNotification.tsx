import { Notification } from '@cv-library/ui';

const MessageContent = () => (
    <>
        <p className="mt-s textsize-body-m">
            Please check the URL and try again. This usually happens when the file can&apos;t be accessed or isn&apos;t
            a valid XML feed.
        </p>
        <p className="mt-m textsize-body-m font-semibold">Common causes include:</p>
        <ul className="mt-m space-y-s textsize-body-m list-disc ps-5">
            <li>The URL is private or requires a login</li>
            <li>The link points to a webpage instead of a raw XML file</li>
            <li>The XML file is malformed or missing key elements</li>
            <li>The feed contains no jobs</li>
            <li>The server blocked our request</li>
        </ul>
        <p className="mt-m textsize-body-m">
            If the issues persist, please contact your ATS provider for further assistance.
        </p>
    </>
);

const AddErrorNotification = () => (
    <Notification
        title={{ label: "We couldn't read the XML feed from the URL you provided." }}
        message={<MessageContent />}
        variant="error"
        className="mb-l w-full"
        closeable={false}
        showIcon={false}
    />
);

AddErrorNotification.displayName = 'AddErrorNotification';

export default AddErrorNotification;

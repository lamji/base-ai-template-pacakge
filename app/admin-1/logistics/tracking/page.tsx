import { LogisticsTrackingPage } from '../../presentations/logistics/LogisticsTrackingPage';
import { adminConfig } from '../../config/admin-config';

export default function TrackingPage() {
    return (
        <LogisticsTrackingPage shipments={adminConfig.dashboard.shipments} />
    );
}

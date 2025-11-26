import React from 'react';
import Layout from '../components/DashboardCards';
import DashboardCards from '../components/DashboardCards';
import InventoryChart from '../components/InventoryChart';
import RecentProducts from '../components/RecentProducts';

export default function Home() {
    return (
        <Layout>
            <DashboardCards />
            <InventoryChart />
            <RecentProducts />
        </Layout>
    );
}
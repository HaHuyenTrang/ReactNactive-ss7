
import Bai1 from '@/components/Bai1'
import Bai2 from '@/components/Bai2'
import Bai3 from '@/components/Bai3'
import Bai4 from '@/components/Bai4'
import Bai5 from '@/components/Bai5'
import Bai6 from '@/components/Bai6'
import Bai7 from '@/components/Bai7'
import Bai8 from '@/components/Bai8'
import { ThemeProvider } from '@/components/ThemeContext'
import React from 'react'
import { View } from 'react-native'

export default function index() {
    return (
        <View>
            {/* <Bai1 />
            <Bai2 />
            <Bai3 />
            <Bai4 />
            <Bai5 /> */}
            <ThemeProvider>
                <Bai6 />
            </ThemeProvider>
            {/* <Bai7 /> */}
            <Bai8 />
        </View>
    )
}

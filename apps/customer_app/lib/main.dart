import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

void main() {
  runApp(const ProviderScope(child: ArcticCustomerApp()));
}

class ArcticCustomerApp extends StatelessWidget {
  const ArcticCustomerApp({super.key});

  @override
  Widget build(BuildContext context) {
    final router = GoRouter(routes: [
      GoRoute(path: '/', builder: (context, state) => const HomeScreen()),
      GoRoute(path: '/booking', builder: (context, state) => const BookingScreen()),
    ]);

    return MaterialApp.router(
      title: 'Arctic AC',
      theme: ThemeData(useMaterial3: true, colorSchemeSeed: Colors.cyan),
      routerConfig: router,
    );
  }
}

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Arctic AC')),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('Premium AC care', style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            const Text('Book repair, installation, gas refill, and AMC plans with live tracking.'),
            const SizedBox(height: 24),
            FilledButton.icon(
              onPressed: () => context.go('/booking'),
              icon: const Icon(Icons.home_repair_service),
              label: const Text('Book service'),
            ),
          ],
        ),
      ),
    );
  }
}

class BookingScreen extends StatelessWidget {
  const BookingScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Choose service')),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: const [
          ListTile(title: Text('AC Repair'), subtitle: Text('Fast diagnostics and repair')),
          ListTile(title: Text('AC Installation'), subtitle: Text('Premium installation')),
          ListTile(title: Text('Gas Refill'), subtitle: Text('Safe refrigerant refill')),
          ListTile(title: Text('AMC'), subtitle: Text('Annual maintenance')),
        ],
      ),
    );
  }
}

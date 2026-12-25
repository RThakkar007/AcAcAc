import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

void main() {
  runApp(const ProviderScope(child: ArcticTechnicianApp()));
}

class ArcticTechnicianApp extends StatelessWidget {
  const ArcticTechnicianApp({super.key});

  @override
  Widget build(BuildContext context) {
    final router = GoRouter(routes: [
      GoRoute(path: '/', builder: (context, state) => const JobsScreen()),
    ]);

    return MaterialApp.router(
      title: 'Arctic AC Technician',
      theme: ThemeData(useMaterial3: true, colorSchemeSeed: Colors.blue),
      routerConfig: router,
    );
  }
}

class JobsScreen extends StatelessWidget {
  const JobsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Technician dashboard')),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: const [
          ListTile(title: Text('Accept job'), subtitle: Text('AC Repair • 2:30 PM')),
          ListTile(title: Text('Update status'), subtitle: Text('On the way')),
          ListTile(title: Text('Upload before/after photos'), subtitle: Text('Complete visit')),
        ],
      ),
    );
  }
}
